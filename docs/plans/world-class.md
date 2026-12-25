# Raise Blode UI to a standard worth copying

Status: implemented in the pull request that adds this file.

## Outcome

Someone who runs `shadcn add @blode/<anything>` gets code that installs, compiles, works by keyboard and screen reader, and looks right in light and dark. Before this change, many installs failed or pulled the wrong component, and several components broke in ways a demo did not show.

Accepted when:

1. Every item installs into a fresh project from a local copy of the registry, and `tsc` passes there.
2. An axe audit of every component page, light and dark, desktop and phone, reports no violations we can fix.
3. The site builds, and lint, types, unit tests, dead-code checks and browser tests pass.
4. Every reported defect was reproduced, or read in the source, before it was changed.

## Approach

1. **Registry.** Prefix Blode dependencies with `@blode/`, give each file the type the CLI uses to choose a folder, and make the build fail on missing files or undeclared imports.
2. **Components.** Fix behaviour, focus, names and contrast. Let every composable part accept `render`, because the CLI rewrites `asChild` to `render` when it installs into a Base UI project.
3. **Gaps.** Add Status, Trace and Code Block, the three pieces that agent and developer products keep rebuilding.
4. **Dependencies.** Update in a commit of their own, so that it can be reverted alone.
5. **Guards.** Run axe over every component page in CI, so that these defects cannot return unnoticed.

## Decisions

| Question                              | Choice                                | Evidence                                                                                                                                                                   | What would flip it                                                    |
| ------------------------------------- | ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Move from Base UI to Vercel's UI SDK? | No                                    | The UI SDK is in beta (0.1.0-beta). Base UI is stable and already underneath every component.                                                                              | UI SDK reaches a stable release and shadcn makes it the default base. |
| How to show focus?                    | A solid 2px ring with a gap           | The old ring at half opacity measured 1.54:1 against white. WCAG asks for 3:1. The new one measures 4.73:1 in light and 4.18:1 in dark.                                    | Nothing; this is the floor.                                           |
| Muted text colour?                    | Lightness 0.54 in light mode          | At 0.556 it measured 4.34:1 on a muted surface. WCAG asks for 4.5:1. It now measures 4.64:1.                                                                               | A change to the muted surface colour.                                 |
| Stacking order?                       | Every floating layer sits at `z-50`   | At `z-110` a menu opened inside a dialog depended on which was mounted first. With one layer, the later one is on top.                                                     | A consumer need for a fixed layer above all others.                   |
| Where does `cn` come from?            | The `cn` package                      | It is what the shadcn CLI writes for new projects, and it removes a file from every install.                                                                               | shadcn reverses the change.                                           |
| Copy the look of well-known products? | No. Take the principle, not the skin  | Product looks, fonts, logos and status icons belong to their owners. The shared ideas, such as a two-layer focus ring and a status that is always worded, are free to use. | Written permission from an owner.                                     |
| Smaller controls by default?          | No. Keep 40px buttons and 48px fields | They suit touch. Products for dense desktop work use 32 to 36px, and `--field-height` already allows it.                                                                   | Repeated requests for a dense default.                                |
| Replace Sonner with a Base UI toast?  | No                                    | Sonner works, and changing it breaks every consumer for no gain that a user would see.                                                                                     | Sonner stops being maintained.                                        |

## Boundaries

- No charts and no full page blocks.
- No change to the deliberate divergences listed in `AGENTS.md`.
- Published installs change only after this is merged and deployed.

## Verification

| Criterion             | How it is checked                                                                                         |
| --------------------- | --------------------------------------------------------------------------------------------------------- |
| Installs and compiles | `npm run check:registry-deps`, and an install of every item into a new project followed by `tsc --noEmit` |
| Accessible            | `npm run test:instant` runs axe over each component page                                                  |
| Site healthy          | `npm run check`, `npm run typecheck`, `npm run test`, `npm run knip`, `npm run build`                     |

No screen reader and no Safari was used. The fixes for typing Japanese, Chinese and Korean in Safari follow its documented event order and were tested by sending the same events in Chromium.

## Recovery

There is no data to migrate. Revert the pull request and redeploy. Consumers own their copies, so nothing they have installed changes.
