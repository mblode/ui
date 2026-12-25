"use client";

import {
  CircleCheckIcon,
  CircleInfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from "blode-icons-react";
import { useTheme } from "next-themes";
import { Toaster as Sonner } from "sonner";
import type { ToasterProps } from "sonner";

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      className="toaster group"
      icons={{
        error: <OctagonXIcon className="size-4" />,
        info: <CircleInfoIcon className="size-4" />,
        loading: <Loader2Icon className="size-4 animate-spin" />,
        success: <CircleCheckIcon className="size-4" />,
        warning: <TriangleAlertIcon className="size-4" />,
      }}
      style={
        {
          "--border-radius": "calc(var(--radius) + 4px)",
          "--normal-bg": "var(--popover)",
          "--normal-border": "var(--border)",
          "--normal-text": "var(--popover-foreground)",
        } as React.CSSProperties
      }
      // The floating surface: same shadow as a menu or a popover.
      toastOptions={{ classNames: { toast: "shadow-popover!" } }}
      theme={theme as ToasterProps["theme"]}
      {...props}
    />
  );
};

export { Toaster };
