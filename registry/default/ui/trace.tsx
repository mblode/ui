"use client";

import { ChevronRightIcon } from "blode-icons-react";
import { motion, useReducedMotion } from "motion/react";
import type * as React from "react";

import { cn } from "cn";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/registry/default/ui/collapsible";

type TraceStatus = "complete" | "error" | "pending" | "running";

const STATUS_LABELS: Record<TraceStatus, string | null> = {
  complete: null,
  error: "Failed",
  pending: "Pending",
  running: "Running",
};

const Trace = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div
    className={cn("flex w-full min-w-0 flex-col gap-2 text-sm", className)}
    data-slot="trace"
    {...props}
  />
);

interface TraceLineProps extends React.ComponentProps<"span"> {
  /** Where this step has got to (default: "complete"). */
  status?: TraceStatus;
  /** Words for the status, read out in place of its colour. Pass one to translate it. */
  statusLabel?: string | null;
}

const TraceLine = ({
  children,
  className,
  status = "complete",
  statusLabel = STATUS_LABELS[status],
  ...props
}: TraceLineProps) => (
  <span
    className={cn(
      "group/trace-line flex w-fit min-w-0 max-w-full items-center gap-2 text-muted-foreground text-sm transition-colors in-[a:hover,button:hover]:text-foreground data-[status=error]:text-destructive data-[status=error]:in-[a:hover,button:hover]:text-destructive",
      className,
    )}
    data-slot="trace-line"
    data-status={status}
    {...props}
  >
    {children}
    {statusLabel ? <span className="sr-only">{statusLabel}</span> : null}
  </span>
);

const TraceIcon = ({ className, ...props }: React.ComponentProps<"span">) => (
  <span
    aria-hidden="true"
    className={cn(
      "flex size-4 shrink-0 items-center justify-center group-data-[status=pending]/trace-line:opacity-60 [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none",
      className,
    )}
    data-slot="trace-icon"
    {...props}
  />
);

const TraceTitle = ({ className, ...props }: React.ComponentProps<"span">) => (
  <span className={cn("min-w-0 truncate", className)} data-slot="trace-title" {...props} />
);

/** Sweeps light across a title while its step runs. */
const TraceShimmer = ({ children }: { children: React.ReactNode }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.span
      // Motion drives this from JavaScript, out of reach of the CSS media query.
      animate={shouldReduceMotion ? undefined : { backgroundPosition: ["100% 0", "0% 0"] }}
      className="bg-[length:300%_100%] bg-[linear-gradient(90deg,var(--muted-foreground)_35%,var(--foreground)_50%,var(--muted-foreground)_65%)] bg-clip-text text-transparent"
      data-slot="trace-shimmer"
      transition={{ duration: 1.5, ease: "easeInOut", repeat: Number.POSITIVE_INFINITY }}
    >
      {children}
    </motion.span>
  );
};

const TraceDescription = ({ className, ...props }: React.ComponentProps<"span">) => (
  <span
    className={cn("shrink-0 tabular-figures text-muted-foreground text-xs", className)}
    data-slot="trace-description"
    {...props}
  />
);

const TraceCollapsible = ({ className, ...props }: React.ComponentProps<typeof Collapsible>) => (
  <Collapsible
    className={cn("flex w-full min-w-0 flex-col", className)}
    data-slot="trace-collapsible"
    {...props}
  />
);

const TraceCollapsibleTrigger = ({
  children,
  className,
  ...props
}: React.ComponentProps<typeof CollapsibleTrigger>) => (
  <CollapsibleTrigger
    className={cn(
      // The negative margin buys a taller target without spreading the lines out.
      "group/trace-trigger -my-1 flex w-fit min-w-0 max-w-full cursor-pointer items-center gap-1 rounded-md py-1 text-left text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring data-disabled:cursor-not-allowed data-disabled:opacity-50",
      className,
    )}
    data-slot="trace-collapsible-trigger"
    {...props}
  >
    {children}
    <TraceIcon className="transition-transform duration-200 group-data-panel-open/trace-trigger:rotate-90">
      <ChevronRightIcon />
    </TraceIcon>
  </CollapsibleTrigger>
);

const TraceCollapsibleContent = ({
  children,
  className,
  ...props
}: Omit<React.ComponentProps<typeof CollapsibleContent>, "className"> & {
  className?: string;
}) => (
  <CollapsibleContent
    className="h-(--collapsible-panel-height) min-w-0 overflow-hidden transition-[height] duration-200 ease-move data-ending-style:h-0 data-starting-style:h-0"
    data-slot="trace-collapsible-content"
    {...props}
  >
    <div
      className={cn(
        "wrap-break-word mt-2 mb-1 ml-[calc(--spacing(2)-1px)] flex min-w-0 flex-col gap-2 border-l pr-1 pl-4 text-muted-foreground leading-relaxed",
        className,
      )}
      data-slot="trace-collapsible-content-inner"
    >
      {children}
    </div>
  </CollapsibleContent>
);

export {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceShimmer,
  TraceTitle,
};
export type { TraceLineProps, TraceStatus };
