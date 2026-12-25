import type { Registry } from "shadcn/schema";

export const hooks: Registry["items"] = [
  {
    description: "A hook that copies text to the clipboard and resets after a timeout.",
    files: [
      {
        path: "hooks/use-copy-to-clipboard.ts",
        type: "registry:hook",
      },
    ],
    name: "use-copy-to-clipboard",
    title: "Use Copy To Clipboard",
    type: "registry:hook",
  },
  {
    description: "A hook that exposes Chromium's deferred install prompt.",
    files: [
      {
        path: "hooks/use-install-prompt.ts",
        type: "registry:hook",
      },
    ],
    name: "use-install-prompt",
    title: "Use Install Prompt",
    type: "registry:hook",
  },
  {
    description: "A hook that detects whether the viewport matches a mobile breakpoint.",
    files: [
      {
        path: "hooks/use-mobile.ts",
        type: "registry:hook",
      },
    ],
    name: "use-mobile",
    title: "Use Mobile",
    type: "registry:hook",
  },
  {
    description: "A hook that reports whether an element has more content than it can show.",
    files: [
      {
        path: "hooks/use-overflow.ts",
        type: "registry:hook",
      },
    ],
    name: "use-overflow",
    title: "Use Overflow",
    type: "registry:hook",
  },
  {
    description: "A hook that observes and tracks the active tab indicator position.",
    files: [
      {
        path: "hooks/use-tab-observer.ts",
        type: "registry:hook",
      },
    ],
    name: "use-tab-observer",
    title: "Use Tab Observer",
    type: "registry:hook",
  },
];
