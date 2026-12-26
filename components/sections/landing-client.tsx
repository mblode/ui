"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import {
  observeSectionViews,
  trackCtaClicked,
  trackFaqOpened,
  trackInstallCommandCopied,
} from "@/analytics";
import { Faq } from "@/components/marketing/faq";
import type { FaqItem } from "@/components/marketing/faq";
import { CopyIcon, useCopyState } from "@/components/copy-state";
import { ScrollablePre } from "@/components/scrollable-pre";
import { Button } from "@/registry/default/ui/button";

/*
 * The landing page is a server component. These are the few pieces that need
 * the browser: the hero's copy button and the analytics callbacks the marketing
 * components accept.
 */

/**
 * Reports `section_viewed` for the landing sections. Each is found by its
 * heading's id, so the ids are stable and no markup is added for tracking. The
 * hero is left out on purpose.
 */
export function SectionViews({ ids }: { ids: string[] }) {
  useEffect(() => {
    const sections = ids.flatMap((id) => {
      const element = document.querySelector(`#${id}`)?.closest("section");
      return element ? [{ element, id }] : [];
    });
    return observeSectionViews(sections);
  }, [ids]);

  return null;
}

const PROMPT_ANNOUNCEMENT = {
  copied: "Prompt copied. Paste it into your coding agent.",
  error: "Couldn’t copy. The prompt is on the page to select.",
  idle: "",
};

/**
 * One way in: a prompt for a coding agent. The line underneath says what it is
 * for, and links the guide for anyone who would rather run the commands.
 */
export function HeroActions({ prompt }: { prompt: string }) {
  const { copy, state } = useCopyState();
  // Outlasts the icon, which resets: selecting by hand takes longer than that.
  const [hasFailed, setHasFailed] = useState(false);

  return (
    <div className="flex min-w-0 flex-col items-start gap-3">
      <Button
        data-state={state}
        onClick={async () => {
          const isCopied = await copy(prompt);
          setHasFailed(!isCopied);
          if (isCopied) {
            trackInstallCommandCopied("hero:Agent prompt");
          }
        }}
        size="lg"
      >
        <CopyIcon state={state} />
        Copy prompt
      </Button>
      <p className="text-pretty text-muted-foreground text-sm">
        {hasFailed
          ? "Couldn’t copy. Select the prompt below and copy it by hand."
          : "Paste it into your coding agent."}{" "}
        {/* The guide is a doc, whose body hangs off `params` and so is not in the
            App Shell a plain prefetch pulls. Upgrading on hover carries the whole
            page. See the `dynamicOnHover` note in next.config.ts. */}
        <Link
          className="rounded-sm text-foreground underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring"
          href="/docs/installation"
          onClick={() => trackCtaClicked("hero", "Install guide")}
          unstable_dynamicOnHover
        >
          Install guide
        </Link>
      </p>
      <output aria-live="polite" className="sr-only">
        {PROMPT_ANNOUNCEMENT[state]}
      </output>
      {hasFailed ? (
        <ScrollablePre className="max-h-64 w-full select-all overflow-auto whitespace-pre-wrap rounded-xl border bg-code p-4 font-mono text-code-foreground text-xs leading-5 outline-none focus-visible:ring-2 focus-visible:ring-ring">
          {prompt}
        </ScrollablePre>
      ) : null}
    </div>
  );
}

export function TrackedFaq({ items }: { items: FaqItem[] }) {
  return <Faq items={items} onOpen={trackFaqOpened} />;
}
