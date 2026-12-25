"use client";

import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer";
import * as React from "react";

import { cn } from "cn";

const Drawer = ({ ...props }: DrawerPrimitive.Root.Props) => (
  <DrawerPrimitive.Root data-slot="drawer" {...props} />
);

const DrawerTrigger = ({
  asChild,
  children,
  ...props
}: DrawerPrimitive.Trigger.Props & {
  asChild?: boolean;
}) => {
  if (asChild) {
    return (
      <DrawerPrimitive.Trigger
        data-slot="drawer-trigger"
        render={children as React.ReactElement}
        {...props}
      />
    );
  }

  return (
    <DrawerPrimitive.Trigger data-slot="drawer-trigger" {...props}>
      {children}
    </DrawerPrimitive.Trigger>
  );
};

const DrawerPortal = ({ ...props }: DrawerPrimitive.Portal.Props) => (
  <DrawerPrimitive.Portal data-slot="drawer-portal" {...props} />
);

const DrawerClose = ({
  asChild,
  children,
  ...props
}: DrawerPrimitive.Close.Props & {
  asChild?: boolean;
}) => {
  if (asChild) {
    return (
      <DrawerPrimitive.Close
        data-slot="drawer-close"
        render={children as React.ReactElement}
        {...props}
      />
    );
  }

  return (
    <DrawerPrimitive.Close data-slot="drawer-close" {...props}>
      {children}
    </DrawerPrimitive.Close>
  );
};

const DrawerBackdrop = ({ className, ...props }: DrawerPrimitive.Backdrop.Props) => (
  <DrawerPrimitive.Backdrop
    className={cn(
      "fixed inset-0 z-50 bg-overlay backdrop-blur-[10px] opacity-[calc(1-var(--drawer-swipe-progress,0))] data-swiping:transition-none transition-opacity duration-350 ease-drawer data-starting-style:opacity-0 data-ending-style:opacity-0 data-ending-style:duration-[calc(var(--drawer-swipe-strength,0.625)*400ms)]",
      className,
    )}
    data-slot="drawer-overlay"
    {...props}
  />
);

const DrawerOverlay = DrawerBackdrop;

const DrawerViewport = ({ className, ...props }: DrawerPrimitive.Viewport.Props) => (
  <DrawerPrimitive.Viewport
    className={cn("fixed inset-0 z-50 outline-none", className)}
    data-slot="drawer-viewport"
    {...props}
  />
);

const DrawerPopup = ({ className, ...props }: DrawerPrimitive.Popup.Props) => (
  <DrawerPrimitive.Popup
    className={cn(
      "group/drawer-content fixed z-50 flex h-auto flex-col shadow-lg bg-popover text-popover-foreground transition-transform duration-350 ease-drawer data-ending-style:duration-[calc(var(--drawer-swipe-strength,0.625)*400ms)] data-swiping:select-none data-swiping:transition-none",
      "data-[swipe-direction=up]:data-starting-style:-translate-y-full data-[swipe-direction=up]:data-ending-style:-translate-y-full data-[swipe-direction=up]:inset-x-0 data-[swipe-direction=up]:top-0 data-[swipe-direction=up]:mx-auto data-[swipe-direction=up]:mb-24 data-[swipe-direction=up]:max-h-[80vh] data-[swipe-direction=up]:rounded-b-2xl data-[swipe-direction=up]:border-b",
      "data-[swipe-direction=down]:data-starting-style:translate-y-full data-[swipe-direction=down]:data-ending-style:translate-y-full data-[swipe-direction=down]:inset-x-0 data-[swipe-direction=down]:bottom-0 data-[swipe-direction=down]:mx-auto data-[swipe-direction=down]:mt-24 data-[swipe-direction=down]:max-h-[80vh] data-[swipe-direction=down]:rounded-t-2xl data-[swipe-direction=down]:border-t",
      "data-[swipe-direction=left]:data-starting-style:-translate-x-full data-[swipe-direction=left]:data-ending-style:-translate-x-full data-[swipe-direction=left]:inset-y-0 data-[swipe-direction=left]:left-0 data-[swipe-direction=left]:w-3/4 data-[swipe-direction=left]:border-r data-[swipe-direction=left]:sm:max-w-sm",
      "data-[swipe-direction=right]:data-starting-style:translate-x-full data-[swipe-direction=right]:data-ending-style:translate-x-full data-[swipe-direction=right]:inset-y-0 data-[swipe-direction=right]:right-0 data-[swipe-direction=right]:w-3/4 data-[swipe-direction=right]:border-l data-[swipe-direction=right]:sm:max-w-sm",
      className,
    )}
    data-slot="drawer-popup"
    {...props}
  />
);

const DrawerContent = ({ className, children, ...props }: DrawerPrimitive.Popup.Props) => (
  <DrawerPortal>
    <DrawerBackdrop />
    <DrawerViewport>
      <DrawerPopup className={className} {...props}>
        <DrawerPrimitive.Content
          className="flex h-full min-h-0 flex-col overflow-y-auto overscroll-contain outline-none"
          data-slot="drawer-content"
        >
          {children}
        </DrawerPrimitive.Content>
      </DrawerPopup>
    </DrawerViewport>
  </DrawerPortal>
);

const DrawerHeader = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div
    className={cn(
      "flex flex-col gap-0.5 p-4 group-data-[swipe-direction=down]/drawer-content:text-center group-data-[swipe-direction=up]/drawer-content:text-center md:gap-1.5 md:text-left",
      className,
    )}
    data-slot="drawer-header"
    {...props}
  />
);

const DrawerFooter = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div
    className={cn("mt-auto flex flex-col gap-2 p-4", className)}
    data-slot="drawer-footer"
    {...props}
  />
);

const DrawerTitle = ({
  className,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Title>) => (
  <DrawerPrimitive.Title
    className={cn("font-semibold text-foreground", className)}
    data-slot="drawer-title"
    {...props}
  />
);

const DrawerDescription = ({
  className,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Description>) => (
  <DrawerPrimitive.Description
    className={cn("text-muted-foreground text-sm", className)}
    data-slot="drawer-description"
    {...props}
  />
);

export {
  Drawer,
  DrawerBackdrop,
  DrawerPortal,
  DrawerPopup,
  DrawerOverlay,
  DrawerTrigger,
  DrawerViewport,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
};
