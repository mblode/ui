import { existsSync } from "node:fs";
import { builtinModules } from "node:module";
import path from "node:path";
import { registrySchema } from "shadcn/schema";
import { Project, SyntaxKind } from "ts-morph";

import { registry } from "../registry/index";
import { PUBLISHED_ITEM_TYPES } from "../registry/item-types";

const IGNORED_PACKAGES = new Set(["next", "react", "react-dom"]);

const NODE_PREFIX_RE = /^node:/u;
const EXTENSION_RE = /\.\w+$/u;
const SCRIPT_RE = /\.tsx?$/u;
const SCOPE = `@${registry.name}/`;
const SCOPED_WITH_VERSION_RE = /^(?<name>@[^/]+\/[^/@]+)(?:@.*)?$/u;
const LOCAL_ITEM_RE = /^@\/registry\/default\/(?<folder>[\w-]+)\/(?<name>[\w-]+)$/u;
/** Where the CLI writes each file type, against the alias the emitted imports use. */
const FOLDER_TYPES: Record<string, string> = {
  hooks: "registry:hook",
  lib: "registry:lib",
  ui: "registry:ui",
};
const UNSCOPED_DECLARED_WITH_VERSION_RE = /^(?<name>[^/@]+)(?:@.*)?$/u;

const NODE_BUILTINS = new Set(
  builtinModules.flatMap((mod) => [mod, mod.replace(NODE_PREFIX_RE, "")]),
);

const sourcePath = (filePath: string) => path.join(process.cwd(), "registry", "default", filePath);

const resolveSibling = (filePath: string, specifier: string) =>
  path.posix.join(path.posix.dirname(filePath), specifier).replace(EXTENSION_RE, "");

type AliasMatcher = (specifier: string) => boolean;
type RegistryItem = (typeof registry.items)[number];

function createAliasMatchers(project: Project): AliasMatcher[] {
  const paths = project.getCompilerOptions().paths ?? {};
  const matchers: AliasMatcher[] = [];

  for (const alias of Object.keys(paths)) {
    if (alias.includes("*")) {
      const [prefix, suffix] = alias.split("*");
      matchers.push(
        (specifier) => specifier.startsWith(prefix) && specifier.endsWith(suffix ?? ""),
      );
      continue;
    }

    matchers.push((specifier) => specifier === alias || specifier.startsWith(`${alias}/`));
  }

  return matchers;
}

function normalizeDeclaredDependency(dependency: string): string {
  let value = dependency.trim();
  if (value.startsWith("npm:")) {
    value = value.slice(4);
  }

  if (value.startsWith("@")) {
    const scoped = value.match(SCOPED_WITH_VERSION_RE);
    if (scoped?.[1]) {
      return scoped[1];
    }

    const [scope, name] = value.split("/");
    return scope && name ? `${scope}/${name}` : value;
  }

  const unscoped = value.match(UNSCOPED_DECLARED_WITH_VERSION_RE);
  if (unscoped?.[1]) {
    return unscoped[1];
  }

  return value.split("/")[0] ?? value;
}

function extractPackageName(specifier: string): string | null {
  if (specifier.startsWith("@")) {
    const [scope, name] = specifier.split("/");
    return scope && name ? `${scope}/${name}` : null;
  }

  const [name] = specifier.split("/");
  return name || null;
}

function resolveExternalPackage(specifier: string, aliasMatchers: AliasMatcher[]): string | null {
  if (
    !specifier ||
    specifier.startsWith(".") ||
    specifier.startsWith("/") ||
    specifier.startsWith("data:")
  ) {
    return null;
  }

  if (specifier.startsWith("node:")) {
    return null;
  }

  if (NODE_BUILTINS.has(specifier)) {
    return null;
  }

  if (aliasMatchers.some((matches) => matches(specifier))) {
    return null;
  }

  const packageName = extractPackageName(specifier);
  if (!packageName || NODE_BUILTINS.has(packageName)) {
    return null;
  }

  if (IGNORED_PACKAGES.has(packageName)) {
    return null;
  }

  return packageName;
}

function collectSpecifiers(sourceFile: import("ts-morph").SourceFile): Set<string> {
  const specifiers = new Set<string>();

  for (const declaration of sourceFile.getImportDeclarations()) {
    specifiers.add(declaration.getModuleSpecifierValue());
  }

  for (const declaration of sourceFile.getExportDeclarations()) {
    const moduleSpecifier = declaration.getModuleSpecifierValue();
    if (moduleSpecifier) {
      specifiers.add(moduleSpecifier);
    }
  }

  for (const call of sourceFile.getDescendantsOfKind(SyntaxKind.CallExpression)) {
    const [firstArg] = call.getArguments();
    if (!firstArg?.isKind(SyntaxKind.StringLiteral)) {
      continue;
    }

    const expression = call.getExpression();
    const isDynamicImport = expression.isKind(SyntaxKind.ImportKeyword);
    const isRequireCall =
      expression.isKind(SyntaxKind.Identifier) && expression.getText() === "require";

    if (isDynamicImport || isRequireCall) {
      specifiers.add(firstArg.getLiteralText());
    }
  }

  return specifiers;
}

/**
 * Every problem below type-checks and builds here, then breaks in a consumer's
 * project, because `@/registry/default/*` always resolves in this repo.
 */
function findProblems(item: RegistryItem, project: Project, matchers: AliasMatcher[]): string[] {
  const problems: string[] = [];
  const owned = new Set(registry.items.map(({ name }) => name));
  const npm = new Set((item.dependencies ?? []).map(normalizeDeclaredDependency));
  const local = new Set(item.registryDependencies);
  const ownFiles = new Set<string>();

  // The CLI resolves a bare name against shadcn's registry, not this one.
  for (const reference of local) {
    if (owned.has(reference)) {
      problems.push(`"${reference}" installs shadcn's item; write "${SCOPE}${reference}"`);
    } else if (reference.startsWith(SCOPE) && !owned.has(reference.slice(SCOPE.length))) {
      problems.push(`"${reference}" is not in this registry`);
    }
  }

  for (const file of item.files ?? []) {
    const { path: filePath, type } = typeof file === "string" ? { path: file, ...item } : file;
    const [folder] = filePath.split("/");
    ownFiles.add(filePath.replace(EXTENSION_RE, ""));

    if (!existsSync(sourcePath(filePath))) {
      problems.push(`${filePath} does not exist`);
    }
    if (FOLDER_TYPES[folder] && FOLDER_TYPES[folder] !== type) {
      problems.push(
        `${filePath} is "${type}"; the CLI needs "${FOLDER_TYPES[folder]}" to place it`,
      );
    }
  }

  for (const file of item.files ?? []) {
    const filePath = typeof file === "string" ? file : file.path;
    const sourceFile = SCRIPT_RE.test(filePath)
      ? project.addSourceFileAtPathIfExists(sourcePath(filePath))
      : undefined;

    for (const specifier of sourceFile ? collectSpecifiers(sourceFile) : []) {
      const match = LOCAL_ITEM_RE.exec(specifier);
      const packageName = resolveExternalPackage(specifier, matchers);

      if (match?.groups) {
        const { folder, name } = match.groups;
        if (!ownFiles.has(`${folder}/${name}`) && !local.has(`${SCOPE}${name}`)) {
          problems.push(`${filePath} imports "${name}"; add "${SCOPE}${name}"`);
        }
      } else if (specifier.startsWith("@/")) {
        problems.push(`${filePath} imports "${specifier}", which is not a registry item`);
      } else if (specifier.startsWith(".") && !ownFiles.has(resolveSibling(filePath, specifier))) {
        problems.push(`${filePath} imports "${specifier}"; use the "@/registry/default" path`);
      } else if (packageName && !npm.has(packageName)) {
        problems.push(`${filePath} imports "${packageName}"; add it to dependencies`);
      }
    }
  }

  return [...new Set(problems)];
}

function run(): void {
  const { items } = registrySchema.parse(registry);
  const project = new Project({
    skipAddingFilesFromTsConfig: true,
    tsConfigFilePath: path.join(process.cwd(), "tsconfig.json"),
  });
  const matchers = createAliasMatchers(project);
  let failed = false;

  for (const item of items) {
    const problems = PUBLISHED_ITEM_TYPES.has(item.type)
      ? findProblems(item, project, matchers)
      : [];

    if (problems.length > 0) {
      failed = true;
      console.error(
        `\n- ${item.name} (${item.type})\n${problems.map((p) => `  - ${p}`).join("\n")}`,
      );
    }
  }

  if (failed) {
    console.error("\n❌ Registry dependency check failed. Fix the item's `_registry.ts` entry.");
    process.exit(1);
  }

  console.log("✅ Registry items declare everything they import.");
}

try {
  run();
} catch (error) {
  console.error(error);
  process.exit(1);
}
