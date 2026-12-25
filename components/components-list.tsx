import Link from "next/link";

import { COMPONENT_CATEGORIES } from "@/config/component-categories";
import { docsConfig } from "@/config/docs";

const items = new Map(
  docsConfig.sidebarNav
    .flatMap((group) => group.items ?? [])
    .flatMap((item) =>
      item.href?.startsWith("/docs/components/")
        ? [[item.href.split("/").pop() ?? "", { href: item.href, title: item.title }] as const]
        : [],
    ),
);

export function ComponentsList() {
  return (
    <div className="divide-y border-y">
      {COMPONENT_CATEGORIES.map((category) => (
        <section
          aria-labelledby={`category-${category.id}`}
          className="grid gap-x-8 gap-y-4 py-8 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
          key={category.id}
        >
          <div className="flex flex-col gap-1">
            <h2
              className="scroll-m-24 font-semibold text-base tracking-tight"
              id={`category-${category.id}`}
            >
              {category.title}
            </h2>
            <p className="text-pretty text-muted-foreground text-sm leading-relaxed">
              {category.description}
            </p>
          </div>
          {/* Lifts the first link onto the heading's baseline. */}
          <ul className="grid grid-cols-2 gap-x-2 sm:-mt-2">
            {category.slugs.map((slug) => {
              const item = items.get(slug);
              return item ? (
                <li key={slug}>
                  <Link
                    unstable_dynamicOnHover
                    className="-mx-2.5 flex min-h-9 items-center rounded-lg px-2.5 font-medium text-sm outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:min-h-11"
                    href={item.href}
                  >
                    {item.title}
                  </Link>
                </li>
              ) : null;
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
