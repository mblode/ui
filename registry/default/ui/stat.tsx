import type * as React from "react";

import { cn } from "cn";

interface StatProps extends Omit<React.ComponentProps<"dl">, "title"> {
  description?: React.ReactNode;
  title: React.ReactNode;
  value: React.ReactNode;
}

const Stat = ({ className, description, title, value, ...props }: StatProps) => (
  <dl
    className={cn(
      "flex flex-col rounded-3xl border border-border bg-card p-4 text-center",
      className,
    )}
    data-slot="stat"
    {...props}
  >
    {/* A term comes before its value in the markup, so a screen reader hears
        what the number is first. `order` puts the number on top for the eye. */}
    <dt className="order-2 truncate font-medium text-sm" data-slot="stat-title">
      {title}
    </dt>
    <dd className="order-1 font-semibold text-2xl tracking-tight" data-slot="stat-value">
      {value}
    </dd>
    {description ? (
      <dd className="order-3 text-muted-foreground text-sm" data-slot="stat-description">
        {description}
      </dd>
    ) : null}
  </dl>
);

export { Stat };
export type { StatProps };
