import { ui } from "../registry/default/ui/_registry";

/**
 * The one number the site quotes. It counts `registry:ui` items: the things
 * `npx shadcn@latest add @blode/<name>` installs as a component. The `@blode/ui`
 * design system, `registry:lib` helpers and examples are not components.
 *
 * Kept out of `config/docs.ts`, which client components import, so the registry
 * manifest never reaches the browser bundle. The relative import is for
 * `content-collections.ts`, which does not resolve `@/`.
 */
export const componentCount = ui.filter((item) => item.type === "registry:ui").length;
