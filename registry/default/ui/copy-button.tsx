"use client";

import { CheckIcon, ClipboardIcon } from "blode-icons-react";
import type * as React from "react";

import { cn } from "cn";
import { useCopyToClipboard } from "@/registry/default/hooks/use-copy-to-clipboard";
import { Button } from "@/registry/default/ui/button";
import { IconSwap } from "@/registry/default/ui/icon-swap";

export interface CopyButtonProps extends Omit<
  React.ComponentProps<typeof Button>,
  "onClick" | "children"
> {
  /** Accessible label (default: "Copy") */
  label?: string;
  /** Callback when text is copied */
  onCopy?: () => void;
  /** Timeout in ms before resetting (default: 2000) */
  timeout?: number;
  /** The text to copy to clipboard */
  value: string;
}

const CopyButton = ({
  value,
  className,
  variant = "ghost",
  size = "icon",
  onCopy,
  timeout = 2000,
  label = "Copy",
  ...props
}: CopyButtonProps) => {
  const { isCopied, copyToClipboard } = useCopyToClipboard({
    onCopy,
    timeout,
  });

  return (
    <Button
      aria-label={label}
      className={cn("shrink-0", className)}
      data-copied={isCopied}
      data-slot="copy-button"
      onClick={() => copyToClipboard(value)}
      size={size}
      type="button"
      variant={variant}
      {...props}
    >
      <IconSwap
        icons={{ copied: <CheckIcon />, idle: <ClipboardIcon /> }}
        value={isCopied ? "copied" : "idle"}
      />
    </Button>
  );
};

export { CopyButton };
