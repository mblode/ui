"use client";

import Link from "next/link";
import * as React from "react";

import { trackDemoOpened } from "@/analytics";
import { ShowcaseGrid } from "@/components/sections/showcase-grid";
import { buttonVariants } from "@/registry/default/ui/button";

// The components that show the most range at card size, ordered so tall and
// short previews share rows evenly. Twelve fills the last row at every width.
const FEATURED = [
  "combobox",
  "stepper",
  "date-picker",
  "command",
  "slider",
  "color-picker",
  "bar-list",
  "dropdown-menu",
  "thinking-steps",
  "tabs",
  "dialog",
  "phone-input",
];

/** A dozen live previews, and the way to the rest. */
export function ComponentWall({ componentCount }: { componentCount: number }) {
  const [announcement, setAnnouncement] = React.useState("");
  const opened = React.useRef(false);

  const handleFirstUse = () => {
    if (!opened.current) {
      opened.current = true;
      trackDemoOpened();
    }
  };

  return (
    <div
      className="flex flex-col gap-6"
      onKeyDownCapture={handleFirstUse}
      onPointerDownCapture={handleFirstUse}
    >
      <ShowcaseGrid onAnnounce={setAnnouncement} slugs={FEATURED} />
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
