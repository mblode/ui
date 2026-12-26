import { ArrowLeftIcon, ArrowRightIcon } from "blode-icons-react";
import Link from "next/link";
import { docsConfig } from "@/config/docs";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types";

const PagerLink = ({ direction, item }: { direction: "next" | "prev"; item: NavItem }) => (
  <Link
    unstable_dynamicOnHover
    className={cn(
      "group flex min-w-0 flex-col gap-0.5 rounded-xl border px-4 py-3 outline-none transition-colors hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring",
      direction === "next" && "col-start-2 items-end text-right",
    )}
    href={item.href ?? "/"}
  >
    <span className="flex items-center gap-1 text-muted-foreground text-xs">
      {direction === "prev" ? <ArrowLeftIcon aria-hidden="true" className="size-3" /> : null}
      {direction === "prev" ? "Previous" : "Next"}
      {direction === "next" ? <ArrowRightIcon aria-hidden="true" className="size-3" /> : null}
    </span>
    <span className="max-w-full truncate font-medium text-foreground">{item.title}</span>
  </Link>
);

/** The Previous / Next strip at the foot of a docs page, and of the landing page. */
export function PagerNav({ next, prev }: { next?: NavItem; prev?: NavItem }) {
  if (!(prev || next)) {
    return null;
  }

  return (
    <nav
      aria-label="Pagination"
      className="mt-8 grid w-full grid-cols-2 gap-3 text-sm"
      id="pagination"
    >
      {prev ? <PagerLink direction="prev" item={prev} /> : null}
      {next ? <PagerLink direction="next" item={next} /> : null}
    </nav>
  );
}

const pages: NavItem[] = docsConfig.sidebarNav.flatMap((group) => group.items ?? []);

/** The sidebar's order, read as a sequence. */
export function getPagerForPath(pathname: string): { next?: NavItem; prev?: NavItem } {
  const index = pages.findIndex((page) => page.href === pathname);

  return index === -1 ? {} : { next: pages[index + 1], prev: pages[index - 1] };
}
