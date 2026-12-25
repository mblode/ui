/**
 * Item types that ship to `public/r`. One list, read by the build and by the
 * dependency check, so a type cannot be published without being checked.
 */
export const PUBLISHED_ITEM_TYPES: ReadonlySet<string> = new Set([
  "registry:ui",
  "registry:lib",
  "registry:hook",
  "registry:block",
  "registry:base",
]);
