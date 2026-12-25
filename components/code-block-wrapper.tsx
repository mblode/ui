"use client";

import React from "react";

import { cn } from "@/lib/utils";
import { Button } from "@/registry/default/ui/button";
import { Separator } from "@/registry/default/ui/separator";

// Clamps long code rather than hiding it, so it is not a Collapsible: Base UI
// takes a closed panel out of view altogether.
export function CodeBlockWrapper({ className, children, ...props }: React.ComponentProps<"div">) {
  const [isOpened, setIsOpened] = React.useState(false);
  const contentId = React.useId();
  const toggle = () => setIsOpened((current) => !current);

  return (
    <div className={cn("relative md:-mx-1", className)} {...props}>
      <div className="absolute top-1.5 right-9 z-10 flex items-center">
        <Button
          aria-controls={contentId}
          aria-expanded={isOpened}
          className="h-7 rounded-md px-2 text-muted-foreground"
          onClick={toggle}
          size="sm"
          variant="ghost"
        >
          {isOpened ? "Collapse" : "Expand"}
        </Button>
        <Separator className="!h-4 mx-1.5" orientation="vertical" />
      </div>
      <div
        className={cn(
          "[&>figure]:md:!mx-0 relative mt-6 overflow-hidden [&>figure]:mt-0",
          !isOpened && "max-h-64 [content-visibility:auto]",
        )}
        id={contentId}
      >
        {children}
      </div>
      {isOpened ? null : (
        // The button above does the same for keyboards and screen readers.
        <button
          aria-hidden="true"
          className="absolute inset-x-0 -bottom-2 flex h-20 cursor-pointer items-center justify-center rounded-b-lg bg-gradient-to-b from-code/70 to-code text-muted-foreground text-sm"
          onClick={toggle}
          tabIndex={-1}
          type="button"
        >
          Expand
        </button>
      )}
    </div>
  );
}
