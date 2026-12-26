"use client";

import { useEffect, useMemo, useState } from "react";

import type { TableOfContents as TocData } from "@/lib/toc";
import { cn } from "@/lib/utils";

interface FlatItem {
  depth: number;
  title: string;
  url: string;
}

function flattenToc(toc: TocData, depth = 2): FlatItem[] {
  const result: FlatItem[] = [];

  if (!toc.items) {
    return result;
  }

  for (const item of toc.items) {
    if (item.title && item.url) {
      result.push({ depth, title: item.title, url: item.url });
    }
    if (item.items) {
      result.push(...flattenToc(item, depth + 1));
    }
  }

  return result;
}

/** Just below the sticky header, where a heading lands when its link is clicked. */
const READING_LINE = 120;

/** The section being read: the last heading to pass the reading line. */
function useActiveItem(itemIds: string[]) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      const { clientHeight, scrollHeight, scrollTop } = document.documentElement;
      // The last sections of a page can be too short to ever reach the line.
      const isAtEnd = scrollTop > 0 && scrollTop + clientHeight >= scrollHeight - 2;
      const passed = itemIds.filter((id) => {
        // By id, not a selector: a slug can start with a digit.
        // oxlint-disable-next-line unicorn/prefer-query-selector
        const heading = document.getElementById(id);
        return heading && (isAtEnd || heading.getBoundingClientRect().top <= READING_LINE);
      });
      setActiveId(passed.at(-1) ?? null);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [itemIds]);

  return activeId;
}

interface TocProps {
  className?: string;
  toc: TocData;
}

export function TableOfContents({ toc, className }: TocProps) {
  const flatItems = useMemo(() => flattenToc(toc), [toc]);
  const itemIds = useMemo(() => flatItems.map((item) => item.url.replace("#", "")), [flatItems]);
  const activeHeading = useActiveItem(itemIds);

  if (!flatItems.length) {
    return null;
  }

  return (
    <nav
      aria-labelledby="toc-title"
      className={cn("flex flex-col gap-2 p-4 pt-0 text-sm", className)}
    >
      <p
        className="sticky top-0 h-6 bg-background font-medium text-muted-foreground text-xs"
        id="toc-title"
      >
        On this page
      </p>
      {flatItems.map((item) => (
        <a
          className="rounded-sm text-[0.8rem] text-muted-foreground no-underline outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring hover:text-foreground data-[depth=3]:pl-4 data-[depth=4]:pl-6 data-[active=true]:text-foreground"
          aria-current={item.url === `#${activeHeading}` ? "location" : undefined}
          data-active={item.url === `#${activeHeading}`}
          data-depth={item.depth}
          href={item.url}
          key={item.url}
        >
          {item.title}
        </a>
      ))}
    </nav>
  );
}
