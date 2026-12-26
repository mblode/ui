"use client";

import type * as React from "react";

import { CopyIcon, useCopyState } from "@/components/copy-state";
import { cn } from "@/lib/utils";
import { Button } from "@/registry/default/ui/button";

export function CopyButton({
  value,
  className,
  variant = "ghost",
  ...props
}: React.ComponentProps<typeof Button> & {
  value: string;
}) {
  const { copy, state } = useCopyState();

  return (
    <Button
      className={cn(
        // The fade covers code that runs under the button.
        "absolute top-2.5 right-2 z-10 size-7 bg-code before:pointer-events-none before:absolute before:inset-y-0 before:right-full before:w-6 before:bg-gradient-to-r before:from-transparent before:to-code",
        className,
      )}
      data-state={state}
      data-slot="copy-button"
      onClick={() => copy(value)}
      size="icon"
      variant={variant}
      {...props}
    >
      <span className="sr-only">
        {state === "error" ? "Couldn’t copy. Select the code and copy it by hand." : "Copy"}
      </span>
      <CopyIcon state={state} />
    </Button>
  );
}
