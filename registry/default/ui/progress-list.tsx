import {
  CheckFilledIcon,
  CirclePlaceholderDashedIcon,
  CirclePlaceholderOnIcon,
} from "blode-icons-react";
import type * as React from "react";

import { cn } from "cn";
import { IconSwap } from "@/registry/default/ui/icon-swap";

const ProgressList = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div className={cn("flex flex-col space-y-1", className)} data-slot="progress-list" {...props} />
);

type ProgressItemState = "completed" | "current" | "pending";

interface ProgressItemProps extends Omit<React.ComponentProps<"div">, "title"> {
  completed?: boolean;
  state?: ProgressItemState;
  title: React.ReactNode;
}

const ProgressItem = ({ className, completed, state, title, ...props }: ProgressItemProps) => {
  const resolvedState = state ?? (completed ? "completed" : "pending");

  return (
    <div
      className={cn("flex flex-row items-center space-x-2", className)}
      data-slot="progress-item"
      data-state={resolvedState}
      {...props}
    >
      <IconSwap
        data-slot="progress-item-icon"
        icons={{
          completed: <CheckFilledIcon className="size-4" />,
          current: (
            <CirclePlaceholderDashedIcon
              className={cn(
                "size-4 text-primary",
                // Only the visible ring spins; the others would cost frames unseen.
                resolvedState === "current" && "animate-spin [animation-duration:2s]",
              )}
            />
          ),
          pending: <CirclePlaceholderOnIcon className="size-4 text-muted-foreground" />,
        }}
        value={resolvedState}
      />
      <div
        className={cn("flex-1 text-left text-sm transition-colors duration-200", {
          "text-muted-foreground": resolvedState === "pending",
          "text-primary": resolvedState === "current",
        })}
        data-slot="progress-item-title"
      >
        {title}
      </div>
    </div>
  );
};

export { ProgressList, ProgressItem };
export type { ProgressItemProps, ProgressItemState };
