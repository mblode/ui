"use client";

import { CircleXFilledIcon } from "blode-icons-react";
import type * as React from "react";
import CurrencyInputField from "react-currency-input-field";
import type { CurrencyInputProps } from "react-currency-input-field";

import { cn } from "cn";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  clearable?: boolean;
  clearClassName?: string;
  hasError?: boolean;
  leftAddon?: React.ReactNode | null;
  leftControl?: React.ReactNode | null;
  onClear?: () => void;
  rightAddon?: React.ReactNode | null;
  rightControl?: React.ReactNode | null;
}

/** Zero is an amount, so it can be cleared like any other. */
const hasValue = (value: unknown) => value === 0 || Boolean(value);

export const CurrencyInput = ({
  className,
  clearClassName,
  hasError,
  clearable,
  onClear,
  leftAddon,
  rightAddon,
  leftControl,
  rightControl,
  ...props
}: CurrencyInputProps & InputProps) => (
  // A div, not a label: a wrapping label would add the text of every addon and
  // button inside it to the name of the field.
  <div
    className={cn("relative block w-full", {
      "input-group": !!leftAddon || !!rightAddon,
    })}
  >
    {leftAddon && <span className="shrink-0 cursor-pointer">{leftAddon}</span>}

    {leftControl && (
      <div className="absolute left-3 flex h-full flex-row place-items-center items-center justify-center">
        {leftControl}
      </div>
    )}

    <div className="w-full">
      <CurrencyInputField
        aria-invalid={hasError || undefined}
        className={cn(
          "input flex h-[var(--field-height)] w-full rounded-[var(--field-radius)] border border-input bg-card px-[var(--field-padding-x)] py-[var(--field-padding-y)] font-normal font-sans text-base text-foreground leading-snug shadow-input placeholder:text-placeholder-foreground focus:border-ring focus:outline-hidden focus:ring-2 focus:ring-ring/15 focus:ring-offset-1 focus:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50",
          {
            "border-destructive-foreground": hasError,
            "pr-9": clearable && hasValue(props.value),
          },
          className,
        )}
        {...props}
      />

      {clearable && hasValue(props.value) && (
        <div className="absolute top-0 right-0 flex flex-row gap-1 pr-3">
          <button
            aria-label="Clear input"
            className={cn(
              "flex h-[var(--field-height)] cursor-pointer items-center justify-center p-0! text-muted-foreground",
              clearClassName,
            )}
            onClick={() => onClear?.()}
            tabIndex={-1}
            type="button"
          >
            <CircleXFilledIcon className="size-5 text-muted-foreground/50" />
          </button>
        </div>
      )}
    </div>

    {rightControl && (
      <div className="absolute top-0 right-3 flex h-full flex-row place-items-center items-center justify-center">
        {rightControl}
      </div>
    )}

    {rightAddon && <span className="cursor-pointer">{rightAddon}</span>}
  </div>
);
