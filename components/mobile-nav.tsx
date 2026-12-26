"use client";

import Link from "next/link";
import { useState } from "react";
import type { ReactNode } from "react";
import { docsConfig } from "@/config/docs";
import { cn } from "@/lib/utils";
import { Button } from "@/registry/default/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/default/ui/popover";

export function MobileNav({
  items,
  className,
}: {
  items: { href: string; label: string }[];
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <Popover onOpenChange={setOpen} open={open}>
        <PopoverTrigger asChild>
          <Button className="-ml-3" size="icon" variant="ghost">
            <div className="relative flex size-4 items-center justify-center">
              <div className="relative size-4">
                <span
                  className={cn(
                    "absolute left-0 block h-0.5 w-4 bg-foreground transition-[top,rotate] duration-150 ease-move",
                    open ? "top-[0.4rem] -rotate-45" : "top-1",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 block h-0.5 w-4 bg-foreground transition-[top,rotate] duration-150 ease-move",
                    open ? "top-[0.4rem] rotate-45" : "top-2.5",
                  )}
                />
              </div>
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            </div>
          </Button>
        </PopoverTrigger>
        <PopoverContent
          align="start"
          alignOffset={-16}
          className="no-scrollbar h-(--available-height) w-(--available-width) overflow-y-auto rounded-none border-none bg-background/90 p-0 shadow-none backdrop-blur duration-100 data-open:animate-none!"
          side="bottom"
          sideOffset={14}
        >
          <div className="flex flex-col gap-12 overflow-auto px-6 py-6">
            <div className="flex flex-col gap-4">
              <div className="font-medium text-muted-foreground text-sm">Menu</div>
              <div className="flex flex-col gap-3">
                <MobileLink href="/" onOpenChange={setOpen}>
                  Home
                </MobileLink>
                {items.map((item) => (
                  <MobileLink href={item.href} key={item.href} onOpenChange={setOpen}>
                    {item.label}
                  </MobileLink>
                ))}
              </div>
            </div>
            {docsConfig.sidebarNav.map((group) => (
              <div className="flex flex-col gap-4" key={group.title}>
                <div className="font-medium text-muted-foreground text-sm">{group.title}</div>
                <div className="flex flex-col gap-3">
                  {group.items?.map((item) =>
                    item.href ? (
                      <MobileLink href={item.href} key={item.href} onOpenChange={setOpen}>
                        {item.title}
                      </MobileLink>
                    ) : null,
                  )}
                </div>
              </div>
            ))}
          </div>
        </PopoverContent>
      </Popover>
      <Link className="flex h-8 items-center font-medium text-lg leading-none" href="/">
        Blode UI
      </Link>
    </div>
  );
}

function MobileLink({
  children,
  href,
  onOpenChange,
}: {
  children: ReactNode;
  href: string;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Link
      className="rounded-md font-medium text-2xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
      href={href}
      onClick={() => onOpenChange(false)}
    >
      {children}
    </Link>
  );
}
