"use client";

import {
  ArrowCornerDownLeftIcon,
  ArrowDownIcon,
  ArrowLeftXIcon,
  ArrowUpIcon,
  ArrowWall2RightIcon,
  CmdIcon,
  ControlIcon,
  OptIcon,
  ShiftIcon,
} from "blode-icons-react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "cn";

type KbdIcon =
  | "mod"
  | "shift"
  | "enter"
  | "command"
  | "ctrl"
  | "alt"
  | "tab"
  | "backspace"
  | "up"
  | "down";

const kbdVariants = cva(
  "pointer-events-none inline-flex h-5 w-fit min-w-5 select-none items-center justify-center gap-1 rounded-sm px-1.5 font-medium font-sans text-xs ring-1 ring-inset [&_svg:not([class*='size-'])]:size-3",
  {
    defaultVariants: {
      variant: "default",
    },
    variants: {
      variant: {
        default:
          "bg-muted text-muted-foreground ring-border [[data-slot=tooltip-content]_&]:bg-background/20 [[data-slot=tooltip-content]_&]:text-background [[data-slot=tooltip-content]_&]:ring-background/20 dark:[[data-slot=tooltip-content]_&]:bg-background/10 dark:[[data-slot=tooltip-content]_&]:ring-background/10",
        tooltip:
          "bg-background/20 text-background ring-background/20 dark:bg-background/10 dark:ring-background/10",
      },
    },
  },
);

interface KbdProps extends React.ComponentProps<"kbd">, VariantProps<typeof kbdVariants> {
  /**
   * Draws a named key. `mod` is the platform's shortcut modifier: ⌘ on Apple
   * devices and Ctrl everywhere else, matching what the shortcut listens for.
   */
  icon?: KbdIcon;
}

const keys: Record<KbdIcon, { icon: React.ReactNode; name: string }> = {
  alt: { icon: <OptIcon />, name: "Option" },
  backspace: { icon: <ArrowLeftXIcon />, name: "Backspace" },
  command: { icon: <CmdIcon />, name: "Command" },
  ctrl: { icon: <ControlIcon />, name: "Control" },
  down: { icon: <ArrowDownIcon />, name: "Down arrow" },
  enter: { icon: <ArrowCornerDownLeftIcon />, name: "Enter" },
  mod: { icon: <CmdIcon />, name: "Command" },
  shift: { icon: <ShiftIcon />, name: "Shift" },
  tab: { icon: <ArrowWall2RightIcon />, name: "Tab" },
  up: { icon: <ArrowUpIcon />, name: "Up arrow" },
};

const noop = () => {
  // The platform does not change while the page is open.
};
const subscribe = () => noop;
const isApplePlatform = () => /Mac|iP(?:hone|ad|od)/u.test(navigator.userAgent);
const assumeApple = () => true;

const KbdKey = ({ icon }: { icon: KbdIcon }) => {
  const isApple = React.useSyncExternalStore(subscribe, isApplePlatform, assumeApple);

  // Off Apple hardware the modifier keys carry words, not glyphs.
  if (!isApple && (icon === "mod" || icon === "ctrl")) {
    return "Ctrl";
  }
  if (!isApple && icon === "alt") {
    return "Alt";
  }

  const key = keys[icon];

  return (
    <>
      <span aria-hidden="true" className="contents">
        {key.icon}
      </span>
      <span className="sr-only">{key.name}</span>
    </>
  );
};

const Kbd = ({ className, variant, children, icon, ...props }: KbdProps) => (
  <kbd className={cn(kbdVariants({ variant }), className)} data-slot="kbd" {...props}>
    {icon ? <KbdKey icon={icon} /> : children}
  </kbd>
);

const KbdGroup = ({ className, ...props }: React.ComponentProps<"kbd">) => (
  <kbd
    className={cn("inline-flex items-center gap-1", className)}
    data-slot="kbd-group"
    {...props}
  />
);

export { Kbd, KbdGroup };
