"use client";

import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import { CirclePlaceholderOnIcon } from "blode-icons-react";
import * as React from "react";

import { cn } from "cn";

type RadioGroupProps = Omit<
  React.ComponentProps<typeof RadioGroupPrimitive>,
  "defaultValue" | "onValueChange" | "value"
> & {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
};

type RadioGroupItemProps = Omit<React.ComponentProps<typeof RadioPrimitive.Root>, "value"> & {
  value: string;
};

const RadioGroup = ({ className, onValueChange, ...props }: RadioGroupProps) => (
  <RadioGroupPrimitive
    className={cn("grid w-full gap-2", className)}
    data-slot="radio-group"
    onValueChange={(nextValue) =>
      onValueChange?.(typeof nextValue === "string" ? nextValue : String(nextValue ?? ""))
    }
    {...props}
  />
);

const RadioGroupItem = ({ className, ...props }: RadioGroupItemProps) => (
  <RadioPrimitive.Root
    className={cn(
      "relative inline-flex aspect-square size-5 shrink-0 cursor-pointer items-center justify-center rounded-full border border-input bg-card align-middle text-primary-foreground shadow-input ring-offset-background transition-[background-color,border-color,scale] duration-150 ease-enter hover:border-input-hover not-data-disabled:active:scale-95 not-data-disabled:active:duration-0",
      "data-checked:border-primary data-checked:bg-primary",
      "focus:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
      "data-disabled:cursor-not-allowed data-disabled:opacity-50",
      className,
    )}
    data-slot="radio-group-item"
    {...props}
  >
    <RadioPrimitive.Indicator
      className="pointer-events-none flex items-center justify-center text-current transition-[opacity,scale] duration-150 ease-enter data-ending-style:duration-100 data-starting-style:scale-50 data-ending-style:opacity-0 data-starting-style:opacity-0"
      data-slot="radio-group-indicator"
    >
      <CirclePlaceholderOnIcon className="size-2.5 fill-current text-primary-foreground" />
    </RadioPrimitive.Indicator>
  </RadioPrimitive.Root>
);

export { RadioGroup, RadioGroupItem };
