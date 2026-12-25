"use client";

import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible";
import * as React from "react";

const Collapsible = ({ ...props }: React.ComponentProps<typeof CollapsiblePrimitive.Root>) => (
  <CollapsiblePrimitive.Root data-slot="collapsible" {...props} />
);

const CollapsibleTrigger = ({
  asChild = false,
  children,
  ...props
}: React.ComponentProps<typeof CollapsiblePrimitive.Trigger> & {
  asChild?: boolean;
}) => {
  const render = asChild ? (children as React.ReactElement) : undefined;

  return (
    <CollapsiblePrimitive.Trigger data-slot="collapsible-trigger" render={render} {...props}>
      {asChild ? null : children}
    </CollapsiblePrimitive.Trigger>
  );
};

type CollapsibleContentProps = Omit<
  React.ComponentProps<typeof CollapsiblePrimitive.Panel>,
  "className"
> & {
  /** Lands on the inner wrapper, so padding and borders don't fight the height */
  className?: string;
  forceMount?: boolean;
};

const CollapsibleContent = ({
  children,
  className,
  forceMount,
  keepMounted,
  ...props
}: CollapsibleContentProps) => (
  <CollapsiblePrimitive.Panel
    // Clipped with a margin rather than hidden, so a focus ring at the edge survives.
    className="flow-root h-(--collapsible-panel-height) min-w-0 overflow-clip transition-[height,opacity] duration-200 ease-move [overflow-clip-margin:4px] data-ending-style:h-0 data-starting-style:h-0 data-ending-style:opacity-0 data-starting-style:opacity-0"
    data-slot="collapsible-content"
    keepMounted={forceMount ?? keepMounted}
    {...props}
  >
    <div className={className}>{children}</div>
  </CollapsiblePrimitive.Panel>
);

export { Collapsible, CollapsibleTrigger, CollapsibleContent };
