import { readFileSync } from "node:fs";
import path from "node:path";

import { COMPONENT_CATEGORIES } from "../config/component-categories";
import { titleOf } from "../config/docs";
import { siteUrl } from "../config/site";
import { examples } from "../registry/default/examples/_registry";
import { ui } from "../registry/default/ui/_registry";

/*
 * Docs are written once and read twice: by a person on the site and by an agent
 * as Markdown. `<Installation name="button" />` becomes the install tabs on the
 * site and a plain command in Markdown. `<ComponentPreview name="button-demo" />`
 * gets the demo's source as its code panel on the site, and becomes that source
 * in Markdown, which is what an agent can use.
 *
 * Everything here comes from the registry, so a page cannot name a dependency
 * the item no longer has. The source is written into the MDX before it is
 * compiled, so the compiler's cache sees an edited demo as an edited page.
 */

const INSTALLATION = /^<Installation name="(?<name>[^"]+)" \/>$/gmu;
/** A prop's value can hold a `>`, as in `className="[&_.preview>div]:w-full"`. */
const PREVIEW = /^[ \t]*<ComponentPreview\b(?<props>(?:"[^"]*"|[^">])*)\/>$/gmu;
const NAME = /\bname="(?<name>[^"]+)"/u;
const HIDE_CODE = /\bhideCode\b/u;
const COMPONENTS_LIST = /^<ComponentsList \/>$/gmu;
const FENCE = /(?<fence>^```[^\n]*\n[\s\S]*?^```$)/gmu;
/** Layout wrappers that mean nothing outside the site. */
const WRAPPER_LINE = /^[ \t]*<\/?(?:Callout|Steps)\b[^>]*>[ \t]*\n?/gmu;
const STEP = /^[ \t]*<Step>(?<text>.*?)<\/Step>$/gmu;
const BLANK_RUN = /\n{3,}/gu;

const registryDir = path.join(process.cwd(), "registry/default");
const items = new Map(ui.map((item) => [item.name, item]));
const demos = new Map(examples.map((item) => [item.name, item]));

const addCommand = (names: string[]) => `npx shadcn@latest add ${names.join(" ")}`;
// Four backticks, so source that holds a fence of its own cannot close this one.
const fence = (language: string, code: string) => `\`\`\`\`${language}\n${code.trim()}\n\`\`\`\``;
const bash = (command: string) => `\`\`\`bash\n${command}\n\`\`\``;

/** Source as it reads once installed, with the import paths a project uses. */
const readSource = (file: string) =>
  readFileSync(path.join(registryDir, file), "utf-8")
    .replaceAll("@/registry/default/", "@/components/")
    .replaceAll("export default", "export");

const FOLDERS: Record<string, string> = {
  "registry:hook": "hooks",
  "registry:lib": "lib",
};

const getItem = (name: string) => {
  const item = items.get(name);
  if (!item) {
    throw new Error(`<Installation name="${name}" /> names nothing in the registry.`);
  }
  return item;
};

/** A registry item's `css` field as the CSS someone would paste. */
const toCss = (rules: object, indent = ""): string =>
  Object.entries(rules)
    .map(([key, value]) =>
      typeof value === "string"
        ? `${indent}${key}: ${value};`
        : `${indent}${key} {\n${toCss(value, `${indent}  `)}\n${indent}}`,
    )
    .join("\n");

const installationMdx = (name: string) => {
  const item = getItem(name);
  const blodeItems = item.registryDependencies ?? [];

  const steps = [
    item.dependencies?.length
      ? `<Step>Install the packages it needs.</Step>\n\n${bash(`npm install ${item.dependencies.join(" ")}`)}`
      : "",
    blodeItems.length
      ? `<Step>Add the Blode UI items it uses.</Step>\n\n${bash(addCommand(blodeItems))}`
      : "",
    ...(item.files ?? []).map((file) => {
      const target = `${FOLDERS[file.type] ?? "components/ui"}/${path.basename(file.path)}`;
      const code = fence(path.extname(file.path).slice(1), readSource(file.path));
      return `<Step>Copy this into \`${target}\`.</Step>\n\n<CodeBlockWrapper>\n\n${code}\n\n</CodeBlockWrapper>`;
    }),
    item.css
      ? `<Step>Add this to your global CSS.</Step>\n\n\`\`\`css\n${toCss(item.css)}\n\`\`\``
      : "",
    "<Step>Change the import paths to match your project.</Step>",
  ].filter(Boolean);

  return `<CodeTabs>

<TabsList>
  <TabsTrigger value="cli">Command</TabsTrigger>
  <TabsTrigger value="manual">Manual</TabsTrigger>
</TabsList>
<TabsContent value="cli">

${bash(addCommand([`@blode/${name}`]))}

</TabsContent>

<TabsContent value="manual">

<Steps>

${steps.join("\n\n")}

</Steps>

</TabsContent>

</CodeTabs>`;
};

const demoSource = (tag: string) => {
  const name = NAME.exec(tag)?.groups?.name ?? "";
  const file = demos.get(name)?.files?.[0]?.path;
  if (!file) {
    throw new Error(`<ComponentPreview name="${name}" /> names no demo in the registry.`);
  }
  return fence("tsx", readSource(file));
};

const componentsIndex = () =>
  COMPONENT_CATEGORIES.map(
    ({ slugs, title }) =>
      `## ${title}\n\n${slugs
        .map((slug) => `- [${titleOf(slug)}](${siteUrl}/docs/components/${slug}.md)`)
        .join("\n")}`,
  ).join("\n\n");

/** What the site compiles. */
export const expandMdx = (content: string) =>
  content
    .replaceAll(INSTALLATION, (_match, name: string) => installationMdx(name))
    .replaceAll(PREVIEW, (tag, props: string) =>
      HIDE_CODE.test(props)
        ? tag
        : `<ComponentPreview${props.trimEnd()}>\n\n${demoSource(tag)}\n\n</ComponentPreview>`,
    );

/** The same page as plain Markdown. */
export const toMarkdown = (content: string) =>
  content
    .split(FENCE)
    .map((part, index) =>
      // Odd parts are the fenced code itself, which is left alone.
      index % 2 === 1
        ? part
        : part
            .replaceAll(INSTALLATION, (_match, name: string) =>
              [
                bash(addCommand([`@blode/${getItem(name).name}`])),
                `The source is at ${siteUrl}/r/${name}.json.`,
              ].join("\n\n"),
            )
            .replaceAll(PREVIEW, (tag) => demoSource(tag))
            .replaceAll(COMPONENTS_LIST, componentsIndex)
            .replaceAll(WRAPPER_LINE, "")
            .replaceAll(STEP, "$<text>")
            .replaceAll(BLANK_RUN, "\n\n"),
    )
    .join("")
    .trim();
