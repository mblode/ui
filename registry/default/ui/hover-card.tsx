"use client";

import { PreviewCard as HoverCardPrimitive } from "@base-ui/react/preview-card";
import * as React from "react";

import { cn } from "cn";

const HoverCard = ({ ...props }: React.ComponentProps<typeof HoverCardPrimitive.Root>) => (
  <HoverCardPrimitive.Root data-slot="hover-card" {...props} />
);

const HoverCardTrigger = ({
  asChild = false,
  children,
  ...props
}: React.ComponentProps<typeof HoverCardPrimitive.Trigger> & {
  asChild?: boolean;
}) => {
  const render = asChild ? (children as React.ReactElement) : undefined;

  return (
    <HoverCardPrimitive.Trigger data-slot="hover-card-trigger" render={render} {...props}>
      {asChild ? null : children}
    </HoverCardPrimitive.Trigger>
  );
};

const HoverCardContent = ({
  asChild = false,
  children,
  className,
  align = "center",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 4,
  ...props
}: React.ComponentProps<typeof HoverCardPrimitive.Popup> &
  Pick<
    React.ComponentProps<typeof HoverCardPrimitive.Positioner>,
    "align" | "alignOffset" | "side" | "sideOffset"
  > & {
    asChild?: boolean;
  }) => {
  const render = asChild ? (children as React.ReactElement) : undefined;

  return (
    <HoverCardPrimitive.Portal data-slot="hover-card-portal">
      <HoverCardPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        className="isolate z-50"
        side={side}
        sideOffset={sideOffset}
      >
        <HoverCardPrimitive.Popup
          className={cn(
            "z-50 w-72 p-4 outline-hidden rounded-xl bg-popover text-popover-foreground shadow-popover ring-1 ring-foreground/10 origin-(--transform-origin) transition-[opacity,scale] duration-150 ease-enter data-starting-style:scale-95 data-ending-style:scale-95 data-starting-style:opacity-0 data-ending-style:opacity-0 data-ending-style:duration-100 data-instant:transition-none",
            className,
          )}
          data-slot="hover-card-content"
          render={render}
          {...props}
        >
          {asChild ? null : children}
        </HoverCardPrimitive.Popup>
      </HoverCardPrimitive.Positioner>
    </HoverCardPrimitive.Portal>
  );
};

export { HoverCard, HoverCardTrigger, HoverCardContent };
