"use client";

import { GripVerticalIcon } from "blode-icons-react";
import * as ResizablePrimitive from "react-resizable-panels";

import { cn } from "cn";
import { useOverflow } from "@/registry/default/hooks/use-overflow";

const ResizablePanelGroup = ({ className, ...props }: ResizablePrimitive.GroupProps) => (
  <ResizablePrimitive.Group
    className={cn("flex h-full w-full aria-[orientation=vertical]:flex-col", className)}
    data-slot="resizable-panel-group"
    {...props}
  />
);

const ResizablePanel = ({
  children,
  className,
  style,
  ...props
}: ResizablePrimitive.PanelProps) => {
  const { isOverflowing, ref } = useOverflow<HTMLDivElement>();

  return (
    // The library scrolls a div of its own that takes no props, so it can never
    // be given a tab stop. This hides that one and scrolls inside it instead.
    <ResizablePrimitive.Panel data-slot="resizable-panel" style={{ overflow: "hidden" }} {...props}>
      <div
        className={cn(
          "size-full overflow-auto outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
          className,
        )}
        data-slot="resizable-panel-content"
        ref={ref}
        style={style}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- a scroll container needs a tab stop to scroll by keyboard
        tabIndex={isOverflowing ? 0 : undefined}
      >
        {children}
      </div>
    </ResizablePrimitive.Panel>
  );
};

const ResizableHandle = ({
  withHandle,
  className,
  ...props
}: ResizablePrimitive.SeparatorProps & {
  withHandle?: boolean;
}) => (
  <ResizablePrimitive.Separator
    className={cn(
      "relative flex w-px items-center justify-center bg-border after:absolute after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2 focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background aria-[orientation=horizontal]:h-px aria-[orientation=horizontal]:w-full aria-[orientation=horizontal]:after:left-0 aria-[orientation=horizontal]:after:h-1 aria-[orientation=horizontal]:after:w-full aria-[orientation=horizontal]:after:translate-x-0 aria-[orientation=horizontal]:after:-translate-y-1/2 [&[aria-orientation=horizontal]>div]:rotate-90",
      className,
    )}
    data-slot="resizable-handle"
    {...props}
  >
    {withHandle && (
      <div className="z-10 flex h-4 w-3 items-center justify-center rounded-xs border bg-border">
        <GripVerticalIcon className="size-2.5" />
      </div>
    )}
  </ResizablePrimitive.Separator>
);

export { ResizableHandle, ResizablePanel, ResizablePanelGroup };
