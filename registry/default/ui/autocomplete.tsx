"use client";

import { Autocomplete as AutocompletePrimitive } from "@base-ui/react/autocomplete";
import type * as React from "react";

import { cn } from "cn";

const Autocomplete = AutocompletePrimitive.Root;

const AutocompleteInput = ({
  className,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.Input>) => (
  <AutocompletePrimitive.Input
    className={cn(
      "input flex h-[var(--field-height)] w-full rounded-[var(--field-radius)] border border-input bg-card px-[var(--field-padding-x)] py-[var(--field-padding-y)] font-normal font-sans text-base text-foreground leading-snug shadow-input transition-colors placeholder:text-placeholder-foreground hover:border-input-hover focus-visible:border-ring focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring/15 focus-visible:ring-offset-1 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50",
      className,
    )}
    data-slot="autocomplete-input"
    {...props}
  />
);

const AutocompletePortal = ({
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.Portal>) => (
  <AutocompletePrimitive.Portal {...props} />
);

const AutocompletePositioner = ({
  className,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.Positioner>) => (
  <AutocompletePrimitive.Positioner
    className={cn("isolate z-50", className)}
    data-slot="autocomplete-positioner"
    {...props}
  />
);

const AutocompletePopup = ({
  className,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.Popup>) => (
  <AutocompletePrimitive.Popup
    className={cn(
      "relative z-50 flex max-h-[250px] flex-col w-(--anchor-width) max-w-(--available-width) overflow-hidden p-0 rounded-xl bg-popover text-popover-foreground shadow-popover ring-1 ring-foreground/10 origin-(--transform-origin) transition-[opacity,scale] duration-150 ease-enter data-starting-style:scale-95 data-ending-style:scale-95 data-starting-style:opacity-0 data-ending-style:opacity-0 data-ending-style:duration-100 data-instant:transition-none",
      className,
    )}
    data-slot="autocomplete-popup"
    {...props}
  />
);

const AutocompleteEmpty = ({
  className,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.Empty>) => (
  <AutocompletePrimitive.Empty
    className={cn(
      "cursor-default px-4 py-3 text-center text-muted-foreground text-sm empty:hidden",
      className,
    )}
    data-slot="autocomplete-empty"
    {...props}
  />
);

const AutocompleteList = ({
  className,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.List>) => (
  <AutocompletePrimitive.List
    className={cn("min-h-0 w-full flex-1 overflow-y-auto overscroll-contain p-1", className)}
    data-slot="autocomplete-list"
    {...props}
  />
);

const AutocompleteItem = ({
  className,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.Item>) => (
  <AutocompletePrimitive.Item
    className={cn(
      "cursor-pointer touch-manipulation rounded-lg px-3 py-2 outline-hidden data-highlighted:bg-accent data-highlighted:text-accent-foreground",
      className,
    )}
    data-slot="autocomplete-item"
    {...props}
  />
);

export {
  Autocomplete,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
  AutocompletePortal,
  AutocompletePositioner,
};
