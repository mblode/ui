"use client";

import Link from "next/link";
import * as React from "react";

import { ThemePicker, useLandingTheme } from "@/components/sections/landing-theme";
import { ShowcaseGrid } from "@/components/sections/showcase-grid";
import { COMPONENT_CATEGORIES } from "@/config/component-categories";
import { buttonVariants } from "@/registry/default/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/registry/default/ui/toggle-group";

// The components that show the most range at card size, ordered so tall and
// short previews share rows evenly.
const FEATURED = [
  "combobox",
  "stepper",
  "date-picker",
  "command",
  "slider",
  "collapsible",
  "input-otp",
  "color-picker",
  "tabs",
  "bar-list",
  "dropdown-menu",
  "thinking-steps",
  "number-field",
  "dialog",
  "toggle-group",
  "phone-input",
  "status",
  "sonner",
];

const FILTERS = [
  { id: "featured", slugs: FEATURED, title: "Featured" },
  ...COMPONENT_CATEGORIES.map(({ id, slugs, title }) => ({ id, slugs, title })),
];

/** Every component preview, a group at a time, in the picked theme. */
export function ComponentWall({ componentCount }: { componentCount: number }) {
  const { style } = useLandingTheme();
  const [filterId, setFilterId] = React.useState("featured");
  const [announcement, setAnnouncement] = React.useState("");
  const filter = FILTERS.find((item) => item.id === filterId) ?? FILTERS[0];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
        <ToggleGroup
          aria-label="Component group"
          className="min-w-0 flex-wrap"
          onValueChange={(next) => {
            const nextId = Array.isArray(next) ? next[0] : next;
            if (nextId) {
              setFilterId(nextId);
              setAnnouncement(`${FILTERS.find((item) => item.id === nextId)?.title} components`);
            }
          }}
          size="lg"
          spacing={1}
          type="single"
          value={filterId}
        >
          {FILTERS.map((item) => (
            <ToggleGroupItem
              className="text-muted-foreground data-pressed:text-foreground pointer-coarse:h-11"
              key={item.id}
              value={item.id}
            >
              {item.title}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <ThemePicker className="shrink-0" compact />
      </div>
      <ShowcaseGrid onAnnounce={setAnnouncement} slugs={filter.slugs} style={style} />
      <Link
        className={buttonVariants({ className: "self-center", variant: "outline" })}
        href="/docs/components"
      >
        Browse all {componentCount} components
      </Link>
      <output aria-live="polite" className="sr-only">
        {announcement}
      </output>
    </div>
  );
}
