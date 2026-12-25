import type { Registry } from "shadcn/schema";

export const ui: Registry["items"] = [
  {
    dependencies: ["@base-ui/react", "cn", "motion"],
    description:
      "A vertically stacked set of interactive headings that reveal or hide associated content.",
    files: [
      {
        path: "ui/accordion.tsx",
        type: "registry:ui",
      },
    ],
    name: "accordion",
    title: "Accordion",
    type: "registry:ui",
  },
  {
    dependencies: ["cn"],
    description:
      "A sheet of platform-aware instructions for installing a web app to the home screen.",
    files: [
      {
        path: "ui/add-to-homescreen.tsx",
        type: "registry:ui",
      },
    ],
    name: "add-to-homescreen",
    registryDependencies: [
      "@blode/button",
      "@blode/copy-button",
      "@blode/sheet",
      "@blode/use-install-prompt",
    ],
    title: "Add to Homescreen",
    type: "registry:ui",
  },
  {
    dependencies: ["class-variance-authority", "cn"],
    description: "A callout that displays a short, important message to attract attention.",
    files: [
      {
        path: "ui/alert.tsx",
        type: "registry:ui",
      },
    ],
    name: "alert",
    title: "Alert",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "cn"],
    description:
      "A modal dialog that interrupts the user with important content and expects a response.",
    files: [
      {
        path: "ui/alert-dialog.tsx",
        type: "registry:ui",
      },
    ],
    name: "alert-dialog",
    registryDependencies: ["@blode/button"],
    title: "Alert Dialog",
    type: "registry:ui",
  },
  {
    dependencies: ["cn"],
    description: "A component that maintains a consistent width-to-height ratio.",
    files: [
      {
        path: "ui/aspect-ratio.tsx",
        type: "registry:ui",
      },
    ],
    name: "aspect-ratio",
    title: "Aspect Ratio",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "cn"],
    description: "An input that suggests matching values while typing.",
    files: [
      {
        path: "ui/autocomplete.tsx",
        type: "registry:ui",
      },
    ],
    name: "autocomplete",
    title: "Autocomplete",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "cn"],
    description: "An image element with a fallback for representing the user.",
    files: [
      {
        path: "ui/avatar.tsx",
        type: "registry:ui",
      },
    ],
    name: "avatar",
    title: "Avatar",
    type: "registry:ui",
  },
  {
    dependencies: ["cn"],
    description: "A compact comparison list that visualises values as horizontal bars.",
    files: [
      {
        path: "ui/bar-list.tsx",
        type: "registry:ui",
      },
    ],
    name: "bar-list",
    title: "Bar List",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "class-variance-authority", "cn"],
    description: "A small status indicator for labelling and categorising items.",
    files: [
      {
        path: "ui/badge.tsx",
        type: "registry:ui",
      },
    ],
    name: "badge",
    title: "Badge",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "blode-icons-react", "cn"],
    description: "A navigation aid that shows the current page location within a hierarchy.",
    files: [
      {
        path: "ui/breadcrumb.tsx",
        type: "registry:ui",
      },
    ],
    name: "breadcrumb",
    title: "Breadcrumb",
    type: "registry:ui",
  },
  {
    dependencies: ["blode-icons-react", "cn"],
    description: "A sticky bar that surfaces actions for the currently selected rows.",
    files: [
      {
        path: "ui/bulk-action-bar.tsx",
        type: "registry:ui",
      },
    ],
    name: "bulk-action-bar",
    registryDependencies: ["@blode/button"],
    title: "Bulk Action Bar",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "class-variance-authority", "cn"],
    description: "An interactive element that triggers an action when clicked.",
    files: [
      {
        path: "ui/button.tsx",
        type: "registry:ui",
      },
    ],
    name: "button",
    registryDependencies: ["@blode/spinner"],
    title: "Button",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "class-variance-authority", "cn"],
    description: "A container that groups related buttons together with shared styling.",
    files: [
      {
        path: "ui/button-group.tsx",
        type: "registry:ui",
      },
    ],
    name: "button-group",
    registryDependencies: ["@blode/separator"],
    title: "Button Group",
    type: "registry:ui",
  },
  {
    dependencies: ["blode-icons-react", "cn", "react-day-picker@latest", "date-fns"],
    description: "A date field component that allows users to pick dates.",
    files: [
      {
        path: "ui/calendar.tsx",
        type: "registry:ui",
      },
    ],
    name: "calendar",
    registryDependencies: ["@blode/button"],
    title: "Calendar",
    type: "registry:ui",
  },
  {
    dependencies: ["cn"],
    description: "A container for grouping related content and actions.",
    files: [
      {
        path: "ui/card.tsx",
        type: "registry:ui",
      },
    ],
    name: "card",
    title: "Card",
    type: "registry:ui",
  },
  {
    dependencies: ["blode-icons-react", "cn", "embla-carousel-react"],
    description: "A slideshow component for cycling through a set of content.",
    files: [
      {
        path: "ui/carousel.tsx",
        type: "registry:ui",
      },
    ],
    name: "carousel",
    registryDependencies: ["@blode/button"],
    title: "Carousel",
    type: "registry:ui",
  },
  {
    dependencies: ["cn"],
    description: "A circular indicator that shows the progress of a task.",
    files: [
      {
        path: "ui/circular-progress.tsx",
        type: "registry:ui",
      },
    ],
    name: "circular-progress",
    title: "Circular Progress",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "cn"],
    description: "A control that allows the user to toggle between checked and unchecked states.",
    files: [
      {
        path: "ui/checkbox.tsx",
        type: "registry:ui",
      },
      {
        path: "ui/checkbox.css",
        type: "registry:ui",
      },
    ],
    name: "checkbox",
    title: "Checkbox",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "cn"],
    description: "A grouped set of related checkboxes managed with shared state.",
    files: [
      {
        path: "ui/checkbox-group.tsx",
        type: "registry:ui",
      },
    ],
    name: "checkbox-group",
    title: "Checkbox Group",
    type: "registry:ui",
  },
  {
    dependencies: ["class-variance-authority", "cn"],
    description: "A frame for code with a title, copy button, line numbers and diff lines.",
    files: [
      {
        path: "ui/code-block.tsx",
        type: "registry:ui",
      },
    ],
    name: "code-block",
    registryDependencies: ["@blode/copy-button", "@blode/use-overflow"],
    title: "Code Block",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react"],
    description: "An interactive component that expands and collapses a panel of content.",
    files: [
      {
        path: "ui/collapsible.tsx",
        type: "registry:ui",
      },
    ],
    name: "collapsible",
    title: "Collapsible",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "blode-icons-react", "cn"],
    description:
      "A saturation area, hue slider, hex input and suggested swatches for choosing a color.",
    files: [
      {
        path: "ui/color-picker.tsx",
        type: "registry:ui",
      },
    ],
    name: "color-picker",
    registryDependencies: ["@blode/button", "@blode/input", "@blode/popover", "@blode/separator"],
    title: "Color Picker",
    type: "registry:ui",
  },
  {
    dependencies: ["blode-icons-react", "cn", "react-currency-input-field"],
    description: "A formatted input field for entering monetary values.",
    files: [
      {
        path: "ui/currency-input.tsx",
        type: "registry:ui",
      },
    ],
    name: "currency-input",
    title: "Currency Input",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "blode-icons-react", "cn", "motion"],
    description:
      "An autocomplete input that combines a text field with a filterable dropdown list.",
    files: [
      {
        path: "ui/combobox.tsx",
        type: "registry:ui",
      },
    ],
    name: "combobox",
    registryDependencies: ["@blode/button", "@blode/input-group"],
    title: "Combobox",
    type: "registry:ui",
  },
  {
    dependencies: ["blode-icons-react", "cn"],
    description: "A searchable picker for Google Fonts with live previews.",
    files: [
      {
        path: "ui/font-picker.tsx",
        type: "registry:ui",
      },
    ],
    name: "font-picker",
    registryDependencies: [
      "@blode/button",
      "@blode/combobox",
      "@blode/google-fonts",
      "@blode/spinner",
    ],
    title: "Font Picker",
    type: "registry:ui",
  },
  {
    dependencies: ["cn"],
    description: "A crossfade between the icons of a control that changes state.",
    files: [
      {
        path: "ui/icon-swap.tsx",
        type: "registry:ui",
      },
    ],
    name: "icon-swap",
    title: "Icon Swap",
    type: "registry:ui",
  },
  {
    dependencies: ["blode-icons-react", "class-variance-authority", "cn"],
    description: "A draggable slider that wipes between a before and after image.",
    files: [
      {
        path: "ui/image-comparison.tsx",
        type: "registry:ui",
      },
    ],
    name: "image-comparison",
    registryDependencies: ["@blode/aspect-ratio"],
    title: "Image Comparison",
    type: "registry:ui",
  },
  {
    dependencies: ["blode-icons-react", "cn", "downshift"],
    description: "A combobox that allows selecting multiple items with tag-style badges.",
    files: [
      {
        path: "ui/multi-combobox.tsx",
        type: "registry:ui",
      },
    ],
    name: "multi-combobox",
    registryDependencies: ["@blode/badge", "@blode/popover"],
    title: "Multi Combobox",
    type: "registry:ui",
  },
  {
    dependencies: ["blode-icons-react", "cmdk", "cn"],
    description: "A command palette for fast, keyboard-driven searching and navigation.",
    files: [
      {
        path: "ui/command.tsx",
        type: "registry:ui",
      },
    ],
    name: "command",
    registryDependencies: ["@blode/dialog"],
    title: "Command",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "blode-icons-react", "cn"],
    description: "A menu that appears on right-click, providing contextual actions.",
    files: [
      {
        path: "ui/context-menu.tsx",
        type: "registry:ui",
      },
    ],
    name: "context-menu",
    title: "Context Menu",
    type: "registry:ui",
  },
  {
    dependencies: ["blode-icons-react", "cn"],
    description: "A button that copies text to the clipboard with animated feedback.",
    files: [
      {
        path: "ui/copy-button.tsx",
        type: "registry:ui",
      },
    ],
    name: "copy-button",
    registryDependencies: ["@blode/button", "@blode/icon-swap", "@blode/use-copy-to-clipboard"],
    title: "Copy Button",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "blode-icons-react", "cn"],
    description: "A modal window that overlays the main content and requires user interaction.",
    files: [
      {
        path: "ui/dialog.tsx",
        type: "registry:ui",
      },
    ],
    name: "dialog",
    registryDependencies: ["@blode/button"],
    title: "Dialog",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "cn"],
    description: "A panel that slides in from the edge of the screen.",
    files: [
      {
        path: "ui/drawer.tsx",
        type: "registry:ui",
      },
    ],
    name: "drawer",
    title: "Drawer",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "blode-icons-react", "cn"],
    description: "A menu that opens from a trigger button, displaying a list of actions.",
    files: [
      {
        path: "ui/dropdown-menu.tsx",
        type: "registry:ui",
      },
    ],
    name: "dropdown-menu",
    title: "Dropdown Menu",
    type: "registry:ui",
  },
  {
    dependencies: ["class-variance-authority", "cn"],
    description: "A placeholder displayed when there is no content or data to show.",
    files: [
      {
        path: "ui/empty.tsx",
        type: "registry:ui",
      },
    ],
    name: "empty",
    title: "Empty",
    type: "registry:ui",
  },
  {
    dependencies: ["class-variance-authority", "cn"],
    description: "A form field wrapper that pairs a label, input, and helper text.",
    files: [
      {
        path: "ui/field.tsx",
        type: "registry:ui",
      },
    ],
    name: "field",
    registryDependencies: ["@blode/label", "@blode/separator"],
    title: "Field",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "cn", "react-hook-form", "@hookform/resolvers", "zod"],
    description: "A form component with validation powered by React Hook Form and Zod.",
    files: [
      {
        path: "ui/form.tsx",
        type: "registry:ui",
      },
    ],
    name: "form",
    registryDependencies: ["@blode/label"],
    title: "Form",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "cn"],
    description: "A popup card that appears when hovering over a trigger element.",
    files: [
      {
        path: "ui/hover-card.tsx",
        type: "registry:ui",
      },
    ],
    name: "hover-card",
    title: "Hover Card",
    type: "registry:ui",
  },
  {
    dependencies: ["blode-icons-react", "cn"],
    description: "A text input field for capturing user data.",
    files: [
      {
        path: "ui/input.tsx",
        type: "registry:ui",
      },
    ],
    name: "input",
    title: "Input",
    type: "registry:ui",
  },
  {
    dependencies: ["class-variance-authority", "cn"],
    description: "A wrapper that combines an input with addons like icons or buttons.",
    files: [
      {
        path: "ui/input-group.tsx",
        type: "registry:ui",
      },
    ],
    name: "input-group",
    registryDependencies: ["@blode/button", "@blode/input", "@blode/textarea"],
    title: "Input Group",
    type: "registry:ui",
  },
  {
    dependencies: ["cn", "input-otp"],
    description: "A one-time password input with individual character fields.",
    files: [
      {
        path: "ui/input-otp.tsx",
        type: "registry:ui",
      },
    ],
    name: "input-otp",
    title: "Input OTP",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "class-variance-authority", "cn"],
    description: "A flexible list item component for menus, settings, and data rows.",
    files: [
      {
        path: "ui/item.tsx",
        type: "registry:ui",
      },
    ],
    name: "item",
    registryDependencies: ["@blode/separator"],
    title: "Item",
    type: "registry:ui",
  },
  {
    dependencies: ["cn"],
    description: "An accessible label that associates text with a form control.",
    files: [
      {
        path: "ui/label.tsx",
        type: "registry:ui",
      },
    ],
    name: "label",
    title: "Label",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "blode-icons-react", "cn"],
    description:
      "A horizontal menu bar with dropdown menus, commonly used for application navigation.",
    files: [
      {
        path: "ui/menubar.tsx",
        type: "registry:ui",
      },
    ],
    name: "menubar",
    title: "Menubar",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "cn"],
    description: "A meter that shows a scalar value within a bounded range.",
    files: [
      {
        path: "ui/meter.tsx",
        type: "registry:ui",
      },
    ],
    name: "meter",
    title: "Meter",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "blode-icons-react", "class-variance-authority", "cn"],
    description: "A responsive navigation component with support for dropdown panels.",
    files: [
      {
        path: "ui/navigation-menu.tsx",
        type: "registry:ui",
      },
    ],
    name: "navigation-menu",
    title: "Navigation Menu",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "cn"],
    description: "A numeric input with increment, decrement, and scrubbing interactions.",
    files: [
      {
        path: "ui/number-field.tsx",
        type: "registry:ui",
      },
    ],
    name: "number-field",
    title: "Number Field",
    type: "registry:ui",
  },
  {
    dependencies: ["blode-icons-react", "cn"],
    description: "A navigation component for paging through content across multiple pages.",
    files: [
      {
        path: "ui/pagination.tsx",
        type: "registry:ui",
      },
    ],
    name: "pagination",
    registryDependencies: ["@blode/button"],
    title: "Pagination",
    type: "registry:ui",
  },
  {
    dependencies: ["blode-icons-react", "cn"],
    description: "A password input with a toggle button to show or hide the password.",
    files: [
      {
        path: "ui/password-input.tsx",
        type: "registry:ui",
      },
    ],
    name: "password-input",
    registryDependencies: ["@blode/icon-swap", "@blode/input"],
    title: "Password Input",
    type: "registry:ui",
  },
  {
    dependencies: ["blode-icons-react", "cn", "react-phone-number-input"],
    description: "An international phone number input with country code selector.",
    files: [
      {
        path: "ui/phone-input.tsx",
        type: "registry:ui",
      },
    ],
    name: "phone-input",
    registryDependencies: [
      "@blode/button",
      "@blode/command",
      "@blode/input",
      "@blode/popover",
      "@blode/scroll-area",
    ],
    title: "Phone Input",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "cn"],
    description: "A floating panel that appears next to a trigger element.",
    files: [
      {
        path: "ui/popover.tsx",
        type: "registry:ui",
      },
    ],
    name: "popover",
    title: "Popover",
    type: "registry:ui",
  },
  {
    // An unknown length sweeps through. At rest, and for anyone who prefers
    // reduced motion, the bar sits still in the middle of the track.
    css: {
      "@keyframes progress-indeterminate": {
        from: { translate: "-100%" },
        to: { translate: "300%" },
      },
    },
    dependencies: ["@base-ui/react", "cn"],
    description: "A horizontal bar that indicates the completion progress of a task.",
    files: [
      {
        path: "ui/progress.tsx",
        type: "registry:ui",
      },
    ],
    name: "progress",
    title: "Progress",
    type: "registry:ui",
  },
  {
    dependencies: ["blode-icons-react", "cn"],
    description: "A vertical list of progress items with completed and pending states.",
    files: [
      {
        path: "ui/progress-list.tsx",
        type: "registry:ui",
      },
    ],
    name: "progress-list",
    registryDependencies: ["@blode/icon-swap"],
    title: "Progress List",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "cn"],
    description: "A confirmation dialog that asks the user for input before proceeding.",
    files: [
      {
        path: "ui/prompt.tsx",
        type: "registry:ui",
      },
    ],
    name: "prompt",
    registryDependencies: ["@blode/button"],
    title: "Prompt",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "blode-icons-react", "cn"],
    description: "A set of mutually exclusive options where only one can be selected.",
    files: [
      {
        path: "ui/radio-group.tsx",
        type: "registry:ui",
      },
    ],
    name: "radio-group",
    title: "Radio Group",
    type: "registry:ui",
  },
  {
    dependencies: ["blode-icons-react", "cn", "react-resizable-panels@^4"],
    description: "A layout component with draggable handles for resizing panels.",
    files: [
      {
        path: "ui/resizable.tsx",
        type: "registry:ui",
      },
    ],
    name: "resizable",
    registryDependencies: ["@blode/use-overflow"],
    title: "Resizable",
    type: "registry:ui",
  },
  {
    dependencies: ["cn"],
    description: "A dialog on desktop that becomes a drawer on small screens.",
    files: [
      {
        path: "ui/responsive-dialog.tsx",
        type: "registry:ui",
      },
    ],
    name: "responsive-dialog",
    registryDependencies: ["@blode/dialog", "@blode/drawer", "@blode/use-mobile"],
    title: "Responsive Dialog",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "cn"],
    description: "A scrollable container with custom styled scrollbars.",
    files: [
      {
        path: "ui/scroll-area.tsx",
        type: "registry:ui",
      },
    ],
    name: "scroll-area",
    title: "Scroll Area",
    type: "registry:ui",
  },
  {
    dependencies: ["blode-icons-react"],
    description: "A search field with a clear button and an optional cycling placeholder.",
    files: [
      {
        path: "ui/search-input.tsx",
        type: "registry:ui",
      },
    ],
    name: "search-input",
    registryDependencies: ["@blode/input-group"],
    title: "Search Input",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "blode-icons-react", "cn"],
    description: "A dropdown control for choosing a single value from a list of options.",
    files: [
      {
        path: "ui/select.tsx",
        type: "registry:ui",
      },
    ],
    name: "select",
    registryDependencies: ["@blode/button"],
    title: "Select",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "cn"],
    description: "A visual divider that separates content into distinct sections.",
    files: [
      {
        path: "ui/separator.tsx",
        type: "registry:ui",
      },
    ],
    name: "separator",
    title: "Separator",
    type: "registry:ui",
  },
  {
    dependencies: ["blode-icons-react", "cn", "sonner"],
    description: "A button that opens the native share sheet and falls back to copying the link.",
    files: [
      {
        path: "ui/share.tsx",
        type: "registry:ui",
      },
    ],
    name: "share",
    registryDependencies: ["@blode/button", "@blode/icon-swap", "@blode/use-copy-to-clipboard"],
    title: "Share",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "blode-icons-react", "cn"],
    description: "A panel that slides in from the edge of the viewport with an overlay.",
    files: [
      {
        path: "ui/sheet.tsx",
        type: "registry:ui",
      },
    ],
    name: "sheet",
    title: "Sheet",
    type: "registry:ui",
  },
  {
    cssVars: {
      dark: {
        "sidebar-accent": "240 3.7% 15.9%",
        "sidebar-accent-foreground": "240 4.8% 95.9%",
        "sidebar-background": "240 5.9% 10%",
        "sidebar-border": "240 3.7% 15.9%",
        "sidebar-foreground": "240 4.8% 95.9%",
        "sidebar-primary": "224.3 76.3% 48%",
        "sidebar-primary-foreground": "0 0% 100%",
        "sidebar-ring": "217.2 91.2% 59.8%",
      },
      light: {
        "sidebar-accent": "240 4.8% 95.9%",
        "sidebar-accent-foreground": "240 5.9% 10%",
        "sidebar-background": "0 0% 98%",
        "sidebar-border": "220 13% 91%",
        "sidebar-foreground": "240 5.3% 26.1%",
        "sidebar-primary": "240 5.9% 10%",
        "sidebar-primary-foreground": "0 0% 98%",
        "sidebar-ring": "217.2 91.2% 59.8%",
      },
    },
    dependencies: ["@base-ui/react", "blode-icons-react", "class-variance-authority", "cn"],
    description: "A collapsible side navigation component with multiple layout variants.",
    files: [
      {
        path: "ui/sidebar.tsx",
        type: "registry:ui",
      },
    ],
    name: "sidebar",
    registryDependencies: [
      "@blode/button",
      "@blode/input",
      "@blode/separator",
      "@blode/sheet",
      "@blode/skeleton",
      "@blode/tooltip",
      "@blode/use-mobile",
    ],
    title: "Sidebar",
    type: "registry:ui",
  },
  {
    dependencies: ["cn"],
    description: "A placeholder animation that indicates content is loading.",
    files: [
      {
        path: "ui/skeleton.tsx",
        type: "registry:ui",
      },
    ],
    name: "skeleton",
    title: "Skeleton",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "cn"],
    description: "A draggable control for selecting a numeric value within a range.",
    files: [
      {
        path: "ui/slider.tsx",
        type: "registry:ui",
      },
    ],
    name: "slider",
    title: "Slider",
    type: "registry:ui",
  },
  {
    dependencies: ["blode-icons-react", "next-themes", "sonner"],
    description: "A toast notification component powered by Sonner.",
    files: [
      {
        path: "ui/sonner.tsx",
        type: "registry:ui",
      },
    ],
    name: "sonner",
    title: "Sonner",
    type: "registry:ui",
  },
  {
    description: "An animated loading indicator for asynchronous operations.",
    files: [
      {
        path: "ui/spinner.tsx",
        type: "registry:ui",
      },
    ],
    name: "spinner",
    title: "Spinner",
    type: "registry:ui",
  },
  {
    dependencies: ["cn"],
    description: "A compact metric card for showing a headline value and label.",
    files: [
      {
        path: "ui/stat.tsx",
        type: "registry:ui",
      },
    ],
    name: "stat",
    title: "Stat",
    type: "registry:ui",
  },
  {
    dependencies: ["blode-icons-react", "class-variance-authority", "cn"],
    description: "A numbered progress indicator for a multi-step flow.",
    files: [
      {
        path: "ui/stepper.tsx",
        type: "registry:ui",
      },
    ],
    name: "stepper",
    registryDependencies: ["@blode/icon-swap"],
    title: "Stepper",
    type: "registry:ui",
  },
  {
    dependencies: ["class-variance-authority", "cn"],
    description: "A coloured dot with a label for the state of something.",
    files: [
      {
        path: "ui/status.tsx",
        type: "registry:ui",
      },
    ],
    name: "status",
    title: "Status",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "cn"],
    description: "A toggle control for switching between on and off states.",
    files: [
      {
        path: "ui/switch.tsx",
        type: "registry:ui",
      },
    ],
    name: "switch",
    title: "Switch",
    type: "registry:ui",
  },
  {
    dependencies: ["cn"],
    description: "A responsive table for displaying structured data in rows and columns.",
    files: [
      {
        path: "ui/table.tsx",
        type: "registry:ui",
      },
    ],
    name: "table",
    registryDependencies: ["@blode/use-overflow"],
    title: "Table",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "class-variance-authority", "cn", "merge-refs"],
    description: "A tabbed interface that organises content into switchable panels.",
    files: [
      {
        path: "ui/tabs.tsx",
        type: "registry:ui",
      },
    ],
    name: "tabs",
    registryDependencies: ["@blode/use-tab-observer"],
    title: "Tabs",
    type: "registry:ui",
  },
  {
    dependencies: ["blode-icons-react", "cn"],
    description: "A multi-line text input field for longer form content.",
    files: [
      {
        path: "ui/textarea.tsx",
        type: "registry:ui",
      },
    ],
    name: "textarea",
    title: "Textarea",
    type: "registry:ui",
  },
  {
    dependencies: ["cn"],
    description: "A select of times at a fixed interval, formatted for the locale.",
    files: [
      {
        path: "ui/time-picker.tsx",
        type: "registry:ui",
      },
    ],
    name: "time-picker",
    registryDependencies: ["@blode/select"],
    title: "Time Picker",
    type: "registry:ui",
  },
  {
    dependencies: ["cn"],
    description: "A searchable list of IANA time zones with their current offset and time.",
    files: [
      {
        path: "ui/timezone-picker.tsx",
        type: "registry:ui",
      },
    ],
    name: "timezone-picker",
    registryDependencies: ["@blode/combobox"],
    title: "Timezone Picker",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "class-variance-authority", "cn"],
    description: "A two-state button that can be toggled on or off.",
    files: [
      {
        path: "ui/toggle.tsx",
        type: "registry:ui",
      },
    ],
    name: "toggle",
    title: "Toggle",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "class-variance-authority", "cn"],
    description: "A set of toggle buttons where one or more can be active.",
    files: [
      {
        path: "ui/toggle-group.tsx",
        type: "registry:ui",
      },
    ],
    name: "toggle-group",
    registryDependencies: ["@blode/toggle"],
    title: "Toggle Group",
    type: "registry:ui",
  },
  {
    dependencies: ["blode-icons-react", "cn", "motion"],
    description: "A compact log of the steps an agent or a job has taken.",
    files: [
      {
        path: "ui/trace.tsx",
        type: "registry:ui",
      },
    ],
    name: "trace",
    registryDependencies: ["@blode/collapsible"],
    title: "Trace",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "cn"],
    description: "A popup that displays helpful information when hovering or focusing an element.",
    docs: `The \`tooltip\` component has been added. Remember to wrap your app with the \`TooltipProvider\` component.

\`\`\`tsx title="app/layout.tsx"
import { TooltipProvider } from "@/components/ui/tooltip"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  )
}
\`\`\`
`,
    files: [
      {
        path: "ui/tooltip.tsx",
        type: "registry:ui",
      },
    ],
    name: "tooltip",
    title: "Tooltip",
    type: "registry:ui",
  },
  {
    dependencies: ["blode-icons-react", "class-variance-authority", "cn"],
    description: "A styled keyboard key indicator for displaying shortcuts and key combinations.",
    files: [
      {
        path: "ui/kbd.tsx",
        type: "registry:ui",
      },
    ],
    name: "kbd",
    title: "Kbd",
    type: "registry:ui",
  },
  {
    dependencies: ["blode-icons-react", "cn"],
    description: "A styled wrapper around the native HTML select element.",
    files: [
      {
        path: "ui/native-select.tsx",
        type: "registry:ui",
      },
    ],
    name: "native-select",
    title: "Native Select",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react"],
    description: "A context provider for managing text direction (LTR/RTL) across components.",
    files: [
      {
        path: "ui/direction.tsx",
        type: "registry:ui",
      },
    ],
    name: "direction",
    title: "Direction",
    type: "registry:ui",
  },
  {
    dependencies: ["blode-icons-react", "cn"],
    description:
      "A square preview tile for an attached file — an image thumbnail or a file icon with name.",
    files: [
      {
        path: "ui/file-thumbnail.tsx",
        type: "registry:ui",
      },
    ],
    name: "file-thumbnail",
    title: "File Thumbnail",
    type: "registry:ui",
  },
  {
    dependencies: ["cn", "motion"],
    description:
      "A chat transcript entry for user and assistant messages, with attachments and a hover meta row.",
    files: [
      {
        path: "ui/chat-message.tsx",
        type: "registry:ui",
      },
    ],
    name: "chat-message",
    registryDependencies: ["@blode/file-thumbnail"],
    title: "Chat Message",
    type: "registry:ui",
  },
  {
    dependencies: [
      "@base-ui/react",
      "blode-icons-react",
      "cn",
      "motion",
      "react-textarea-autosize",
    ],
    description:
      "A chat composer with an auto-resizing textarea, action slots, a send button, and drag-and-drop attachments.",
    files: [
      {
        path: "ui/input-message.tsx",
        type: "registry:ui",
      },
    ],
    name: "input-message",
    registryDependencies: ["@blode/button", "@blode/file-thumbnail"],
    title: "Input Message",
    type: "registry:ui",
  },
  {
    dependencies: ["cn", "motion"],
    description:
      "An animated status indicator with a morphing glyph and cycling text for thinking states.",
    files: [
      {
        path: "ui/thinking-indicator.tsx",
        type: "registry:ui",
      },
    ],
    name: "thinking-indicator",
    title: "Thinking Indicator",
    type: "registry:ui",
  },
  {
    dependencies: ["blode-icons-react", "cn", "motion"],
    description: "A collapsible chain-of-thought stepper with steps, sources, details, and images.",
    files: [
      {
        path: "ui/thinking-steps.tsx",
        type: "registry:ui",
      },
    ],
    name: "thinking-steps",
    registryDependencies: ["@blode/accordion", "@blode/badge"],
    title: "Thinking Steps",
    type: "registry:ui",
  },
  {
    dependencies: ["blode-icons-react", "cn", "motion"],
    description:
      "A stepped questionnaire with single- or multi-select options, free-form answers, and skip.",
    files: [
      {
        path: "ui/ask-user-questions.tsx",
        type: "registry:ui",
      },
    ],
    name: "ask-user-questions",
    registryDependencies: ["@blode/button", "@blode/kbd"],
    title: "Ask User Questions",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "class-variance-authority", "cn"],
    description:
      "A message surface for chat interfaces, with variants, alignment, reactions, and composable content.",
    files: [
      {
        path: "ui/bubble.tsx",
        type: "registry:ui",
      },
    ],
    name: "bubble",
    title: "Bubble",
    type: "registry:ui",
  },
  {
    dependencies: ["cn"],
    description:
      "A row primitive for chat transcripts, pairing an avatar with content, header, and footer, aligned to the start or end.",
    files: [
      {
        path: "ui/message.tsx",
        type: "registry:ui",
      },
    ],
    name: "message",
    title: "Message",
    type: "registry:ui",
  },
  {
    dependencies: ["@shadcn/react", "blode-icons-react", "cn"],
    description:
      "A chat scroll container that anchors turns, opens saved transcripts, follows streamed responses, loads history without jumping, and jumps to any message.",
    files: [
      {
        path: "ui/message-scroller.tsx",
        type: "registry:ui",
      },
    ],
    name: "message-scroller",
    registryDependencies: ["@blode/button"],
    title: "Message Scroller",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "class-variance-authority", "cn"],
    description:
      "A card for files and images with upload, processing, error, and done states, an optional full-card trigger, and a scrollable group.",
    files: [
      {
        path: "ui/attachment.tsx",
        type: "registry:ui",
      },
    ],
    name: "attachment",
    registryDependencies: ["@blode/button", "@blode/use-overflow"],
    title: "Attachment",
    type: "registry:ui",
  },
  {
    dependencies: ["@base-ui/react", "class-variance-authority", "cn"],
    description:
      "A compact inline status line for activity feeds and transcripts, with optional icon, separator, and border variants.",
    files: [
      {
        path: "ui/marker.tsx",
        type: "registry:ui",
      },
    ],
    name: "marker",
    title: "Marker",
    type: "registry:ui",
  },
  {
    dependencies: ["blode-icons-react", "cn"],
    description: "An editor for opening hours across the days of the week.",
    files: [
      {
        path: "ui/weekly-hours.tsx",
        type: "registry:ui",
      },
    ],
    name: "weekly-hours",
    registryDependencies: [
      "@blode/button",
      "@blode/dropdown-menu",
      "@blode/field",
      "@blode/switch",
      "@blode/time-picker",
      "@blode/tooltip",
    ],
    title: "Weekly Hours",
    type: "registry:ui",
  },
];
