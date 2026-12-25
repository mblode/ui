export function fixImport(content: string) {
  const regex =
    /@\/(?<pkg>.+?)\/(?<type>(?:.*?\/)?(?:components|ui|hooks|lib))\/(?<component>[\w-]+)/gu;

  const replacement = (match: string, _path: string, type: string, component: string) => {
    if (type.endsWith("components")) {
      return `@/components/${component}`;
    }
    if (type.endsWith("ui")) {
      return `@/components/ui/${component}`;
    }
    if (type.endsWith("hooks")) {
      return `@/hooks/${component}`;
    }
    if (type.endsWith("lib")) {
      return `@/lib/${component}`;
    }

    return match;
  };

  return content.replaceAll(regex, replacement);
}
