"use client";

import { Slider as SliderPrimitive } from "@base-ui/react/slider";
import type * as React from "react";

import { cn } from "cn";

type SliderProps = Omit<
  React.ComponentProps<typeof SliderPrimitive.Root>,
  "defaultValue" | "onValueChange" | "value"
> & {
  value?: number[];
  defaultValue?: number[];
  onValueChange?: (value: number[]) => void;
  showValue?: boolean;
  showOrigin?: boolean;
};

const RANGE_NAMES = ["minimum", "maximum"];

const Slider = ({
  "aria-label": ariaLabel,
  className,
  defaultValue,
  onValueChange,
  value,
  min = 0,
  max = 100,
  showOrigin,
  showValue,
  ...props
}: SliderProps) => {
  const thumbCount = (value ?? defaultValue ?? [min]).length;

  return (
    <SliderPrimitive.Root
      className={cn(
        "data-[orientation=vertical]:h-full data-[orientation=horizontal]:w-full",
        className,
      )}
      data-slot="slider"
      defaultValue={defaultValue ?? [min]}
      max={max}
      min={min}
      onValueChange={(nextValue) =>
        onValueChange?.(Array.isArray(nextValue) ? [...nextValue] : [nextValue])
      }
      value={value}
      {...props}
    >
      <SliderPrimitive.Control className="relative flex h-[var(--field-height)] w-full cursor-grab touch-none select-none items-center data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col data-[disabled]:opacity-50">
        <SliderPrimitive.Track
          className="relative h-[12px] w-full grow overflow-hidden rounded-full bg-muted"
          data-slot="slider-track"
        >
          <SliderPrimitive.Indicator
            className="absolute h-full bg-primary"
            data-slot="slider-range"
          />
          {showOrigin && (
            <div className="pointer-events-none absolute top-1/2 left-1/2 h-[12px] w-[2px] -translate-x-1/2 -translate-y-1/2 bg-foreground/30" />
          )}
        </SliderPrimitive.Track>
        {Array.from({ length: thumbCount }, (_, index) => (
          <SliderPrimitive.Thumb
            // The name belongs on the thumb: it is the control. A range needs
            // two names, or both ends announce as the same slider.
            aria-label={
              ariaLabel && thumbCount === 2 ? `${ariaLabel}, ${RANGE_NAMES[index]}` : ariaLabel
            }
            className="block size-[28px] rounded-full border-[0.5px] border-border bg-white shadow-lg transition-colors hover:border-input-hover focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50"
            data-slot="slider-thumb"
            key={index}
          >
            {showValue && (
              <SliderPrimitive.Value
                aria-hidden="true"
                className="absolute top-[36px] left-1/2 h-[32px] w-fit -translate-x-1/2 text-center text-foreground text-xs tabular-figures"
              >
                {(_formatted, currentValues) => currentValues[index]}
              </SliderPrimitive.Value>
            )}
          </SliderPrimitive.Thumb>
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  );
};

export { Slider };
