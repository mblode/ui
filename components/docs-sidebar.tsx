"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import { asset } from "@/config/site";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/registry/default/ui/sidebar";
import type { SidebarNavItem } from "@/types";

const MENU_BUTTON_CLASS =
  "relative h-[30px] w-fit overflow-visible border border-transparent text-[0.8rem] font-medium after:absolute after:inset-x-0 after:-inset-y-1 after:z-0 after:rounded-md";

/** Brings the current page's link into the sidebar's own view, and only then. */
const useRevealActiveLink = (pathname: string) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = ref.current;
    const link = list?.querySelector(`a[href="${asset(pathname)}"]`);
    if (!(list && link)) {
      return;
    }

    const view = list.getBoundingClientRect();
    const target = link.getBoundingClientRect();
    if (target.top < view.top || target.bottom > view.bottom) {
      list.scrollTop += target.top - view.top - view.height / 2;
    }
  }, [pathname]);

  return ref;
};

export function DocsSidebar({
  items,
  ...props
}: React.ComponentProps<typeof Sidebar> & { items: SidebarNavItem[] }) {
  const pathname = usePathname();
  const listRef = useRevealActiveLink(pathname);

  return (
    <Sidebar
      className="sticky top-[calc(var(--header-height)+0.6rem)] z-30 hidden h-[calc(100svh-10rem)] overscroll-none bg-transparent [--sidebar-menu-width:--spacing(56)] lg:flex"
      collapsible="none"
      {...props}
    >
      <div className="h-9" />
      <div className="absolute top-8 z-10 h-8 w-(--sidebar-menu-width) shrink-0 bg-gradient-to-b from-background via-background/80 to-background/50 blur-xs" />
      <div className="absolute top-12 right-2 bottom-0 hidden h-full w-px bg-gradient-to-b from-transparent via-border to-transparent lg:flex" />
      <SidebarContent
        className="no-scrollbar mx-auto w-(--sidebar-menu-width) overflow-x-hidden px-2"
        ref={listRef}
      >
        <nav aria-label="Docs" className="flex flex-col gap-2">
          {items.map((group) => (
            <SidebarGroup className="first:pt-6" key={group.title}>
              <SidebarGroupLabel className="font-medium text-muted-foreground">
                {group.title}
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu className="gap-0.5">
                  {(group.items ?? []).map((item) =>
                    item.href ? (
                      <SidebarMenuItem key={item.href}>
                        <SidebarMenuButton
                          className={MENU_BUTTON_CLASS}
                          isActive={pathname === item.href}
                          render={
                            <Link
                              unstable_dynamicOnHover
                              aria-current={pathname === item.href ? "page" : undefined}
                              href={item.href}
                            />
                          }
                        >
                          <span className="absolute inset-0 flex w-(--sidebar-menu-width) bg-transparent" />
                          {item.title}
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ) : null,
                  )}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
          <div className="sticky -bottom-1 z-10 h-16 shrink-0 bg-gradient-to-t from-background via-background/80 to-background/50 blur-xs" />
        </nav>
      </SidebarContent>
    </Sidebar>
  );
}
