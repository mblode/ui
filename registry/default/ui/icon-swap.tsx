import type * as React from "react";

import { cn } from "cn";

export interface IconSwapProps<Name extends string> extends Omit<
  React.ComponentProps<"span">,
  "children"
> {
  /** One icon per state. They share a cell, so the control never changes size. */
  icons: Record<Name, React.ReactNode>;
  /** The state to show */
  value: NoInfer<Name>;
}

/**
 * Crossfades between the icons of a control that changes state. Every icon stays
 * mounted, so a second change part-way through turns round from where it is.
 *
 * The icons are decoration. The control says what they mean: give it a label
 * that changes, or a state such as `aria-pressed`.
 */
const IconSwap = <Name extends string>({
  className,
  icons,
  value,
  ...props
}: IconSwapProps<Name>) => (
  <span
    aria-hidden="true"
    className={cn("inline-grid shrink-0 place-items-center", className)}
    data-slot="icon-swap"
    data-value={value}
    {...props}
  >
    {(Object.entries(icons) as [Name, React.ReactNode][]).map(([name, icon]) => (
      <span
        className="col-start-1 row-start-1 inline-flex items-center justify-center transition-[opacity,scale,filter] duration-200 ease-enter data-inactive:scale-80 data-inactive:opacity-0 data-inactive:blur-xs"
        data-inactive={name === value ? undefined : ""}
        key={name}
      >
        {icon}
      </span>
    ))}
  </span>
);

export { IconSwap };
