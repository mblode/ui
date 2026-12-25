"use client";

import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import type * as React from "react";

import { cn } from "cn";

const Progress = ({
  className,
  value,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root>) => (
  <ProgressPrimitive.Root
    className={cn("relative h-2 w-full overflow-hidden rounded-full bg-primary/20", className)}
    data-slot="progress"
    value={value}
    {...props}
  >
    <ProgressPrimitive.Track className="h-full w-full">
      <ProgressPrimitive.Indicator
        className="h-full w-full flex-1 bg-primary transition-[width] duration-300 ease-move data-indeterminate:w-1/3 data-indeterminate:translate-x-full data-indeterminate:animate-[progress-indeterminate_1.4s_ease-in-out_infinite]"
        data-slot="progress-indicator"
      />
    </ProgressPrimitive.Track>
  </ProgressPrimitive.Root>
);

export { Progress };
