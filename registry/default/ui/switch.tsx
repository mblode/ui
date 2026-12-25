"use client";

import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import type * as React from "react";

import { cn } from "cn";

const Switch = ({ className, ...props }: React.ComponentProps<typeof SwitchPrimitive.Root>) => (
  <SwitchPrimitive.Root
    className={cn(
      "group/switch peer inline-flex h-[24px] w-[42px] shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 ease-move focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background data-disabled:cursor-not-allowed data-checked:bg-primary data-unchecked:bg-input data-disabled:opacity-50 data-unchecked:hover:bg-input-hover",
      className,
    )}
    data-slot="switch"
    {...props}
  >
    <SwitchPrimitive.Thumb
      className={cn(
        "pointer-events-none block h-[18px] w-[18px] rounded-full bg-card shadow-sm ring-0 transition-[translate,width] duration-200 ease-move data-checked:translate-x-[21px] data-unchecked:translate-x-[3px] dark:bg-card-foreground dark:data-checked:bg-primary-foreground",
        // The thumb leans into the press, towards the side it is about to travel to.
        "group-not-data-disabled/switch:group-active/switch:w-[22px] group-not-data-disabled/switch:group-active/switch:data-checked:translate-x-[17px]",
      )}
      data-slot="switch-thumb"
    />
  </SwitchPrimitive.Root>
);

export { Switch };
