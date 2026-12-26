"use client";

import { MacbookAirIcon, MoonIcon, SearchIcon, SunIcon } from "blode-icons-react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import React from "react";

import { docsConfig } from "@/config/docs";
import { Button } from "@/registry/default/ui/button";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/registry/default/ui/command";
import { Kbd, KbdGroup } from "@/registry/default/ui/kbd";
import type { SidebarNavItem } from "@/types";

const [start, components] = docsConfig.sidebarNav;

const GROUPS: SidebarNavItem[] = [
  {
    ...start,
    items: [
      ...(start.items ?? []),
      {
        href: "/theme-visualizer",
        keywords: ["theme", "colours", "preview"],
        title: "Theme Visualiser",
      },
    ],
  },
  components,
];

const THEMES = [
  { icon: SunIcon, title: "Light", value: "light" },
  { icon: MoonIcon, title: "Dark", value: "dark" },
  { icon: MacbookAirIcon, title: "System", value: "system" },
];

const isTextField = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable || target.matches("input, textarea, select"));

export function CommandMenu() {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const { setTheme } = useTheme();

  React.useEffect(() => {
    const down = (event: KeyboardEvent) => {
      const isModK = event.key === "k" && (event.metaKey || event.ctrlKey);
      // "/" is a character someone may be typing. Mod+K is not.
      const isSlash = event.key === "/" && !isTextField(event.target);

      if (event.defaultPrevented || !(isModK || isSlash)) {
        return;
      }

      event.preventDefault();
      setOpen((current) => !current);
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const run = (command: () => void) => {
    setOpen(false);
    command();
  };

  return (
    <>
      <Button
        aria-label="Search"
        className="size-8 md:hidden"
        onClick={() => setOpen(true)}
        size="icon"
        variant="ghost"
      >
        <SearchIcon />
      </Button>
      <Button
        className="hidden h-8 w-48 justify-between rounded-lg pr-1.5 pl-3 font-normal text-muted-foreground shadow-none md:flex lg:w-56 xl:w-64 dark:bg-card"
        onClick={() => setOpen(true)}
        variant="outline"
      >
        Search…
        <KbdGroup aria-hidden="true">
          <Kbd icon="mod" />
          <Kbd>K</Kbd>
        </KbdGroup>
      </Button>
      <CommandDialog onOpenChange={setOpen} open={open}>
        <CommandInput placeholder="Search components and docs…" />
        <CommandList>
          <CommandEmpty>Nothing matches. Try another name.</CommandEmpty>
          {GROUPS.map((group) => (
            <CommandGroup heading={group.title} key={group.title}>
              {group.items?.map(({ href, keywords, title }) =>
                href ? (
                  <CommandItem
                    key={href}
                    keywords={keywords}
                    onSelect={() => run(() => router.push(href))}
                    value={title}
                  >
                    {title}
                  </CommandItem>
                ) : null,
              )}
            </CommandGroup>
          ))}
          <CommandGroup heading="Appearance">
            {THEMES.map(({ icon: Icon, title, value }) => (
              <CommandItem key={value} onSelect={() => run(() => setTheme(value))} value={title}>
                <Icon />
                {title}
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
