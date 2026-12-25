import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";
import type * as React from "react";

import { cn } from "cn";

const statusDotVariants = cva("relative inline-flex size-2 shrink-0 rounded-full", {
  defaultVariants: {
    variant: "neutral",
  },
  variants: {
    variant: {
      destructive: "bg-destructive",
      neutral: "bg-muted-foreground",
      success: "bg-success",
      warning: "bg-warning",
    },
  },
});

interface StatusProps extends React.ComponentProps<"span">, VariantProps<typeof statusDotVariants> {
  /** The state in words. Required, because colour alone does not reach everyone. */
  children: React.ReactNode;
  /** Pulses the dot for something in progress right now. */
  live?: boolean;
}

const Status = ({ children, className, live = false, variant, ...props }: StatusProps) => (
  <span
    className={cn("inline-flex w-fit items-center gap-2 whitespace-nowrap text-sm", className)}
    data-slot="status"
    {...props}
  >
    <span aria-hidden="true" className={statusDotVariants({ variant })} data-slot="status-dot">
      {live ? (
        <span className="absolute inset-0 animate-ping rounded-full bg-inherit opacity-75" />
      ) : null}
    </span>
    {children}
  </span>
);

export { Status, statusDotVariants };
export type { StatusProps };
