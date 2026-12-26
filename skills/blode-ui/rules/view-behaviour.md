---
title: Keep Views Stable, Shareable, And Focused
impact: HIGH
tags: layout-shift, loading, url-state, dialogs, lists
---

## Keep Views Stable, Shareable, And Focused

A view should hold still while it loads, survive a reload, and have one obvious next step.

**Incorrect (selection reflows the label, state is lost on reload):**

```tsx
const [tab, setTab] = useState("open");

<button className={cn(isActive && "font-semibold")}>Open</button>;
```

**Correct (selection uses fill or colour, state lives in the URL):**

```tsx
const tab = useSearchParams().get("tab") ?? "open";

<button className={cn("text-muted-foreground", isActive && "bg-accent text-foreground")}>
  Open
</button>;
```

Keep these defaults:

- One filled primary `Button` per view. The rest are `secondary`, `outline`, or `ghost`
- Reserve space for loading, hover, and selected states. Never change font weight on selection
- Use one `Skeleton` layout that matches the result. Do not chain skeletons or flash `Empty` while loading
- Hide a section that does not apply. Use `Empty` only where the person can add what is missing, with the button that adds it
- Keep tabs, filters, and settings in the URL, and leave the defaults out
- Do not open a dialog from a dialog. Add a step to the first one, or use a page. The exception is a short confirmation before work is lost
- Make the whole row the target when a row opens something, with a cue that is visible before hover
- Cap long lists and offer "Show more"
- Let a toolbar wrap before it scrolls, so no action sits past the edge
