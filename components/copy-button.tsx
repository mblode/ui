"use client";

import React from "react";

import { CopyIcon, useCopyState } from "@/components/marketing/install-command";
import { cn } from "@/lib/utils";
import { Button } from "@/registry/default/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/registry/default/ui/dropdown-menu";

type DropdownMenuTriggerProps = React.ComponentProps<typeof DropdownMenuTrigger>;

export function CopyButton({
  value,
  className,
  variant = "ghost",
  ...props
}: React.ComponentProps<typeof Button> & {
  value: string;
  src?: string;
}) {
  const { copy, state } = useCopyState();

  return (
    <Button
      className={cn(
        "absolute top-3 right-2 z-10 size-7 bg-code hover:opacity-100 focus-visible:opacity-100",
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
        {state === "error" ? "Couldn't copy. Select the code and copy it by hand." : "Copy"}
      </span>
      <CopyIcon state={state} />
    </Button>
  );
}

interface CopyWithClassNamesProps extends DropdownMenuTriggerProps {
  className?: string;
  classNames: string;
  value: string;
}

export function CopyWithClassNames({
  value,
  classNames,
  className,
  ...props
}: CopyWithClassNamesProps) {
  const { copy, state } = useCopyState();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild {...props}>
        <Button
          className={cn(
            "relative z-10 size-7 bg-code hover:opacity-100 focus-visible:opacity-100",
            className,
          )}
          size="icon"
          variant="ghost"
        >
          <CopyIcon state={state} />
          <span className="sr-only">
            {state === "error" ? "Couldn't copy. Select the code and copy it by hand." : "Copy"}
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => copy(value)}>Component</DropdownMenuItem>
        <DropdownMenuItem onClick={() => copy(classNames)}>Classname</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
