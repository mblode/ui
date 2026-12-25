export interface ComponentCategory {
  /** One sentence for the catalogue page. */
  description: string;
  id: string;
  /** Doc slugs, in the order the catalogue shows them. */
  slugs: string[];
  title: string;
}

/**
 * How the catalogue and the landing wall group the component docs. Every doc
 * under `/docs/components` belongs to exactly one group;
 * `component-categories.test.ts` fails when one is missing or listed twice.
 */
export const COMPONENT_CATEGORIES: ComponentCategory[] = [
  {
    description: "Controls that do something, and say on the spot that they did it.",
    id: "actions",
    slugs: [
      "bulk-action-bar",
      "button",
      "button-group",
      "copy-button",
      "icon-swap",
      "share",
      "toggle",
      "toggle-group",
    ],
    title: "Actions",
  },
  {
    description: "Fields, pickers and the labels and errors that go with them.",
    id: "forms",
    slugs: [
      "autocomplete",
      "calendar",
      "checkbox",
      "checkbox-group",
      "color-picker",
      "combobox",
      "currency-input",
      "date-picker",
      "field",
      "font-picker",
      "input",
      "input-group",
      "input-otp",
      "label",
      "multi-combobox",
      "native-select",
      "number-field",
      "password-input",
      "phone-input",
      "radio-group",
      "search-input",
      "select",
      "slider",
      "switch",
      "textarea",
      "time-picker",
      "timezone-picker",
      "weekly-hours",
    ],
    title: "Forms",
  },
  {
    description: "Menus, dialogs and panels that open over the page.",
    id: "overlays",
    slugs: [
      "add-to-homescreen",
      "alert-dialog",
      "command",
      "context-menu",
      "dialog",
      "drawer",
      "dropdown-menu",
      "hover-card",
      "popover",
      "prompt",
      "responsive-dialog",
      "sheet",
      "tooltip",
    ],
    title: "Overlays",
  },
  {
    description: "Ways to move around an app and see where you are in it.",
    id: "navigation",
    slugs: ["breadcrumb", "menubar", "navigation-menu", "pagination", "sidebar", "stepper", "tabs"],
    title: "Navigation",
  },
  {
    description: "People, records, figures, media and code.",
    id: "data",
    slugs: [
      "avatar",
      "badge",
      "bar-list",
      "card",
      "carousel",
      "code-block",
      "data-table",
      "image-comparison",
      "item",
      "kbd",
      "stat",
      "status",
      "table",
      "typography",
    ],
    title: "Data display",
  },
  {
    description: "Progress, loading, empty and finished states.",
    id: "feedback",
    slugs: [
      "alert",
      "circular-progress",
      "empty",
      "meter",
      "progress",
      "progress-list",
      "skeleton",
      "sonner",
      "spinner",
    ],
    title: "Feedback",
  },
  {
    description: "Transcripts, composers and the visible work of an agent.",
    id: "chat",
    slugs: [
      "ask-user-questions",
      "attachment",
      "bubble",
      "chat-message",
      "input-message",
      "marker",
      "message",
      "message-scroller",
      "thinking-indicator",
      "thinking-steps",
      "trace",
    ],
    title: "Chat and agents",
  },
  {
    description: "Structure for what is inside a screen.",
    id: "layout",
    slugs: ["accordion", "aspect-ratio", "collapsible", "resizable", "scroll-area", "separator"],
    title: "Layout",
  },
];
