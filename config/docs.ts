import { COMPONENT_CATEGORIES } from "./component-categories";
import type { SidebarNavItem } from "@/types";

interface DocsConfig {
  sidebarNav: SidebarNavItem[];
}

/** Titles that are not just the slug in title case. */
const TITLES: Record<string, string> = {
  "add-to-homescreen": "Add to Homescreen",
  "input-otp": "Input OTP",
};

/** What people call a component elsewhere, so search finds it under that name too. */
const KEYWORDS: Record<string, string[]> = {
  accordion: ["disclosure", "faq", "expand"],
  "add-to-homescreen": ["pwa", "install app"],
  alert: ["banner", "callout", "notice"],
  "alert-dialog": ["confirm", "modal"],
  "ask-user-questions": ["survey", "wizard", "agent"],
  attachment: ["file", "upload"],
  autocomplete: ["typeahead", "suggestions"],
  avatar: ["profile", "initials"],
  badge: ["tag", "chip", "pill", "label"],
  "bar-list": ["chart", "ranking"],
  bubble: ["chat"],
  "bulk-action-bar": ["selection", "toolbar"],
  button: ["link", "cta"],
  "button-group": ["split button", "toolbar"],
  calendar: ["date"],
  card: ["panel"],
  carousel: ["slider", "gallery"],
  "circular-progress": ["ring", "loading"],
  "code-block": ["syntax", "snippet"],
  collapsible: ["disclosure", "expand"],
  "color-picker": ["colour"],
  combobox: ["select", "search", "typeahead"],
  command: ["cmdk", "palette", "search"],
  "context-menu": ["right click"],
  "copy-button": ["clipboard"],
  "currency-input": ["money", "price"],
  "data-table": ["grid", "sort", "filter"],
  "date-picker": ["calendar"],
  dialog: ["modal", "popup"],
  drawer: ["bottom sheet", "vaul"],
  "dropdown-menu": ["menu", "actions"],
  empty: ["empty state", "zero state"],
  field: ["form", "error", "validation"],
  "hover-card": ["preview", "popup"],
  "icon-swap": ["animation", "toggle"],
  "image-comparison": ["before after", "slider"],
  input: ["text field", "form"],
  "input-message": ["composer", "chat"],
  "input-otp": ["one-time code", "2fa", "verification"],
  item: ["list", "row"],
  kbd: ["keyboard", "shortcut"],
  marker: ["divider", "chat"],
  meter: ["gauge", "usage"],
  "multi-combobox": ["multiselect", "tags"],
  "native-select": ["dropdown"],
  "number-field": ["stepper", "quantity"],
  popover: ["popup"],
  progress: ["loading", "bar"],
  "progress-list": ["checklist", "tasks"],
  prompt: ["confirm", "modal"],
  "radio-group": ["options"],
  resizable: ["split", "panels"],
  "responsive-dialog": ["modal", "drawer"],
  "scroll-area": ["scrollbar", "overflow"],
  select: ["dropdown"],
  separator: ["divider", "rule"],
  sheet: ["side panel", "slide over", "modal"],
  sidebar: ["navigation"],
  skeleton: ["loading", "placeholder"],
  slider: ["range"],
  sonner: ["toast", "notification", "snackbar"],
  spinner: ["loading", "loader"],
  stat: ["metric", "kpi"],
  status: ["dot", "indicator"],
  stepper: ["steps", "wizard"],
  switch: ["toggle"],
  "thinking-indicator": ["loading", "ai"],
  "thinking-steps": ["reasoning", "ai"],
  "toggle-group": ["segmented control"],
  tooltip: ["hint", "popup"],
  trace: ["log", "agent", "ai"],
  typography: ["text", "headings", "prose"],
  "weekly-hours": ["opening hours", "schedule"],
};

export const titleOf = (slug: string) =>
  TITLES[slug] ??
  slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

// The catalogue's groups are the one list of components. The sidebar, the pager
// and search show the same set in alphabetical order.
const components: SidebarNavItem[] = COMPONENT_CATEGORIES.flatMap(({ slugs }) => slugs)
  .map((slug) => ({
    href: `/docs/components/${slug}`,
    keywords: KEYWORDS[slug],
    title: titleOf(slug),
  }))
  .toSorted((a, b) => a.title.localeCompare(b.title, "en", { sensitivity: "base" }));

export const docsConfig: DocsConfig = {
  sidebarNav: [
    {
      items: [
        { href: "/", title: "Showcase" },
        { href: "/docs", title: "Introduction" },
        { href: "/docs/installation", keywords: ["setup", "cli", "init"], title: "Installation" },
        {
          href: "/docs/theming",
          keywords: ["tokens", "colours", "css variables", "dark mode", "fonts", "radius"],
          title: "Theming",
        },
        { href: "/docs/icons", title: "Icons" },
        { href: "/docs/skills", keywords: ["ai", "agent", "claude"], title: "Skills" },
        { href: "/docs/components", title: "Components" },
      ],
      title: "Get started",
    },
    { items: components, title: "Components" },
  ],
};
