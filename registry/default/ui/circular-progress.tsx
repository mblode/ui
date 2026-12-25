"use client";

import type * as React from "react";

import { cn } from "cn";

interface CircularProgressProps extends React.ComponentProps<"div"> {
  hideText?: boolean;
  strokeWidth?: number;
  value: number;
}

const CircularProgress = ({
  "aria-label": ariaLabel = "Progress",
  "aria-labelledby": ariaLabelledBy,
  value,
  strokeWidth = 4,
  className,
  hideText,
  ...props
}: CircularProgressProps) => {
  const percentage = Math.min(Math.max(value, 0), 100);
  const radius = 16;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className={cn("relative", className)} {...props}>
      <progress
        aria-label={ariaLabelledBy ? undefined : ariaLabel}
        aria-labelledby={ariaLabelledBy}
        className="sr-only"
        max={100}
        value={percentage}
      />
      <svg
        aria-hidden="true"
        className="size-full -rotate-90"
        viewBox="0 0 36 36"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          className="stroke-current text-primary/30"
          cx="18"
          cy="18"
          fill="none"
          r={radius}
          strokeWidth={strokeWidth}
        />
        <circle
          className="stroke-current text-primary"
          cx="18"
          cy="18"
          fill="none"
          r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          strokeWidth={strokeWidth}
          style={{
            transition: "stroke-dashoffset 300ms cubic-bezier(0.25, 1, 0.5, 1)",
          }}
        />
      </svg>

      {!hideText && (
        <div
          aria-hidden="true"
          className="absolute start-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 leading-none"
        >
          <span className="text-center font-bold text-primary leading-none dark:text-foreground">
            {Math.round(percentage)}%
          </span>
        </div>
      )}
    </div>
  );
};

export { CircularProgress };
