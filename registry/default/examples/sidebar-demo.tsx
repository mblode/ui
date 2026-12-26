"use client";

import {
  ChevronRightIcon,
  ChevronsUpDownIcon,
  FolderIcon,
  LogOutIcon,
  MoreHorizontalIcon,
  ReceiptBillIcon,
  Settings2Icon,
  Trash2Icon,
  PeopleIcon,
} from "blode-icons-react";
import { useState } from "react";
import type { ComponentProps } from "react";

import { Avatar, AvatarFallback } from "@/registry/default/ui/avatar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/registry/default/ui/collapsible";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/registry/default/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
  useSidebar,
} from "@/registry/default/ui/sidebar";

const LINKS = [
  { badge: "3", icon: ReceiptBillIcon, title: "Invoices" },
  { icon: PeopleIcon, title: "Clients" },
  { icon: Settings2Icon, title: "Settings" },
];

const PROJECTS = ["Northwind redesign", "Lumen Labs launch", "Halyard brand"];

const ProjectMenu = ({ project }: { project: string }) => {
  const { isMobile } = useSidebar();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<SidebarMenuAction aria-label={`Actions for ${project}`} showOnHover />}
      >
        <MoreHorizontalIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align={isMobile ? "end" : "start"}
        className="w-44"
        side={isMobile ? "bottom" : "right"}
      >
        <DropdownMenuItem>
          <FolderIcon />
          Open project
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <Trash2Icon />
          Delete project
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

const AccountMenu = () => {
  const { isMobile } = useSidebar();

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger render={<SidebarMenuButton size="lg" />}>
            <Avatar className="size-8">
              <AvatarFallback>AW</AvatarFallback>
            </Avatar>
            <div className="grid flex-1 text-left leading-tight">
              <span className="truncate font-medium text-sm">Ada Whitfield</span>
              <span className="truncate text-xs">ada@northwind.com</span>
            </div>
            <ChevronsUpDownIcon className="ml-auto" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48" side={isMobile ? "bottom" : "right"}>
            <DropdownMenuItem>
              <Settings2Icon />
              Account settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <LogOutIcon />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
};

export default function SidebarDemo(props: ComponentProps<typeof Sidebar>) {
  const [page, setPage] = useState("Invoices");

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon" {...props}>
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={() => setPage("Invoices")} size="lg">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary font-medium text-sidebar-primary-foreground">
                  N
                </div>
                <span className="truncate font-medium">Northwind</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              <Collapsible className="group/collapsible" defaultOpen render={<SidebarMenuItem />}>
                <CollapsibleTrigger render={<SidebarMenuButton tooltip="Projects" />}>
                  <FolderIcon />
                  <span>Projects</span>
                  <ChevronRightIcon className="ml-auto transition-transform duration-200 group-data-open/collapsible:rotate-90" />
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <SidebarMenuSub>
                    {["Active", "Archived"].map((title) => (
                      <SidebarMenuSubItem key={title}>
                        <SidebarMenuSubButton
                          isActive={page === `${title} projects`}
                          onClick={() => setPage(`${title} projects`)}
                          render={<button aria-label={`${title} projects`} type="button" />}
                        >
                          <span>{title}</span>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                </CollapsibleContent>
              </Collapsible>
              {LINKS.map(({ badge, icon: Icon, title }) => (
                <SidebarMenuItem key={title}>
                  <SidebarMenuButton
                    isActive={page === title}
                    onClick={() => setPage(title)}
                    tooltip={title}
                  >
                    <Icon />
                    <span>{title}</span>
                  </SidebarMenuButton>
                  {badge ? <SidebarMenuBadge>{badge}</SidebarMenuBadge> : null}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
          <SidebarGroup className="group-data-[collapsible=icon]:hidden">
            <SidebarGroupLabel>Recent projects</SidebarGroupLabel>
            <SidebarMenu>
              {PROJECTS.map((project) => (
                <SidebarMenuItem key={project}>
                  <SidebarMenuButton isActive={page === project} onClick={() => setPage(project)}>
                    <span>{project}</span>
                  </SidebarMenuButton>
                  <ProjectMenu project={project} />
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <AccountMenu />
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      {/* The page around this demo already has a <main>. */}
      <SidebarInset render={<div />}>
        <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <span className="font-medium text-sm">{page}</span>
        </header>
      </SidebarInset>
    </SidebarProvider>
  );
}
