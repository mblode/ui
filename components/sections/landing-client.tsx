"use client";

import Link from "next/link";
import { useEffect } from "react";

import {
  observeSectionViews,
  trackCtaClicked,
  trackFaqOpened,
  trackInstallCommandCopied,
} from "@/analytics";
import { Faq } from "@/components/marketing/faq";
import type { FaqItem } from "@/components/marketing/faq";
import { CopyIcon, InstallCommand, useCopyState } from "@/components/marketing/install-command";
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

const PROMPT_STATUS = {
  copied: "Prompt copied. Paste it into your coding agent.",
  error: "Couldn’t copy. Select the prompt below and copy it by hand.",
  idle: "Paste the prompt into your coding agent, or run the command yourself.",
};

/**
 * Two ways in, for the two people who arrive: a prompt for a coding agent, and
 * the command it would run. The line underneath says what each is for, then
 * what to do next once the prompt is on the clipboard.
 */
export function HeroActions({ command, prompt }: { command: string; prompt: string }) {
  const { copy, state } = useCopyState();

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button
          className="self-start sm:self-auto"
          data-state={state}
          onClick={async () => {
            if (await copy(prompt)) {
              trackInstallCommandCopied("hero:Agent prompt");
            }
          }}
          size="lg"
        >
          <CopyIcon state={state} />
          Copy prompt
        </Button>
        <InstallCommand
          className="sm:flex-1"
          command={command}
          onCopy={() => trackInstallCommandCopied("hero:New project")}
        />
      </div>
      <p className="text-pretty text-muted-foreground text-sm">
        <output aria-live="polite">{PROMPT_STATUS[state]}</output>{" "}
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
      {state === "error" ? (
        <ScrollablePre className="max-h-64 select-all overflow-auto whitespace-pre-wrap rounded-xl border bg-code p-4 font-mono text-code-foreground text-xs leading-5 outline-none focus-visible:ring-2 focus-visible:ring-ring">
          {prompt}
        </ScrollablePre>
      ) : null}
    </div>
  );
}

export function TrackedFaq({ items }: { items: FaqItem[] }) {
  return <Faq items={items} onOpen={trackFaqOpened} />;
}
