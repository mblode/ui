"use client";

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import type { VariantProps } from "class-variance-authority";
import type * as React from "react";
import { createContext, useContext, useMemo } from "react";

import { cn } from "cn";
import { toggleVariants } from "@/registry/default/ui/toggle";

const ToggleGroupContext = createContext<
  VariantProps<typeof toggleVariants> & {
    spacing?: number;
  }
>({
  size: "default",
  spacing: 0,
  variant: "default",
});

type ToggleGroupValue = string | string[];

type ToggleGroupProps = Omit<
  React.ComponentProps<typeof ToggleGroupPrimitive>,
  "defaultValue" | "multiple" | "onValueChange" | "value"
> &
  VariantProps<typeof toggleVariants> & {
    type?: "single" | "multiple";
    spacing?: number;
    value?: ToggleGroupValue;
    defaultValue?: ToggleGroupValue;
    onValueChange?: (value: ToggleGroupValue) => void;
    multiple?: boolean;
  };

const normalizeToggleGroupValue = (
  value: ToggleGroupValue | undefined,
): readonly string[] | undefined => {
  if (value === undefined) {
    return undefined;
  }

  if (Array.isArray(value)) {
    return value;
  }

  return value === "" ? [] : [value];
};

const ToggleGroup = ({
  className,
  defaultValue,
  multiple,
  onValueChange,
  type,
  variant,
  size,
  spacing = 0,
  style,
  value,
  children,
  ...props
}: ToggleGroupProps) => {
  const resolvedMultiple = type ? type === "multiple" : (multiple ?? false);
  const contextValue = useMemo(() => ({ size, spacing, variant }), [size, spacing, variant]);

  // The gap stays even when the caller passes a style of their own.
  const gap = { "--gap": spacing } as React.CSSProperties;
  const mergedStyle: typeof style =
    typeof style === "function" ? (state) => ({ ...gap, ...style(state) }) : { ...gap, ...style };

  return (
    <ToggleGroupPrimitive
      className={cn(
        "group/toggle-group flex w-fit items-center gap-[--spacing(var(--gap))] rounded-md data-[spacing=default]:data-[variant=outline]:shadow-xs",
        className,
      )}
      data-size={size}
      data-slot="toggle-group"
      data-spacing={spacing}
      data-variant={variant}
      defaultValue={normalizeToggleGroupValue(defaultValue)}
      multiple={resolvedMultiple}
      onValueChange={(nextValue) => {
        if (!onValueChange) {
          return;
        }

        if (resolvedMultiple) {
          onValueChange(nextValue);
          return;
        }

        onValueChange(nextValue[0] ?? "");
      }}
      value={normalizeToggleGroupValue(value)}
      {...props}
      style={mergedStyle}
    >
      <ToggleGroupContext.Provider value={contextValue}>{children}</ToggleGroupContext.Provider>
    </ToggleGroupPrimitive>
  );
};

const ToggleGroupItem = ({
  className,
  children,
  variant,
  size,
  ...props
}: React.ComponentProps<typeof TogglePrimitive> & VariantProps<typeof toggleVariants>) => {
  const context = useContext(ToggleGroupContext);

  return (
    <TogglePrimitive
      className={cn(
        toggleVariants({
          size: context.size || size,
          variant: context.variant || variant,
        }),
        "w-auto min-w-0 shrink-0 px-3 active:scale-100 focus:z-10 focus-visible:z-10",
        "data-[spacing=0]:data-[variant=outline]:border-l-0 data-[spacing=0]:rounded-none data-[spacing=0]:shadow-none data-[spacing=0]:last:rounded-r-md data-[spacing=0]:data-[variant=outline]:first:border-l data-[spacing=0]:first:rounded-l-md",
        className,
      )}
      data-size={context.size || size}
      data-slot="toggle-group-item"
      data-spacing={context.spacing}
      data-variant={context.variant || variant}
      {...props}
    >
      {children}
    </TogglePrimitive>
  );
};

export { ToggleGroup, ToggleGroupItem };
