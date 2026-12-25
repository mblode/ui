"use client";

import { BookIcon, ClockIcon, FileTextIcon, FolderIcon, MailIcon } from "blode-icons-react";
import Link from "next/link";
import type { ReactNode } from "react";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/registry/default/ui/navigation-menu";

const products = [
  { description: "Files, feedback and approvals in one place.", title: "Projects" },
  { description: "Log hours from the work itself.", title: "Time tracking" },
  { description: "Turn hours into an invoice and get paid.", title: "Invoicing" },
  { description: "See which projects make money.", title: "Reports" },
];

const ProductLink = ({ children, title }: { children: ReactNode; title: string }) => (
  <li>
    <NavigationMenuLink render={<Link href="#" />}>
      <div className="flex flex-col gap-1">
        <div className="font-medium">{title}</div>
        <div className="text-muted-foreground">{children}</div>
      </div>
    </NavigationMenuLink>
  </li>
);

const ResourceLink = ({ children, icon }: { children: ReactNode; icon: ReactNode }) => (
  <li>
    <NavigationMenuLink render={<Link href="#" />}>
      {icon}
      {children}
    </NavigationMenuLink>
  </li>
);

export default function NavigationMenuDemo() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Product</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-72 gap-1 md:w-[30rem] md:grid-cols-2">
              {products.map(({ description, title }) => (
                <ProductLink key={title} title={title}>
                  {description}
                </ProductLink>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-52">
              <ResourceLink icon={<BookIcon />}>Guides</ResourceLink>
              <ResourceLink icon={<FolderIcon />}>Templates</ResourceLink>
              <ResourceLink icon={<ClockIcon />}>What’s new</ResourceLink>
              <ResourceLink icon={<FileTextIcon />}>API reference</ResourceLink>
              <ResourceLink icon={<MailIcon />}>Contact support</ResourceLink>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink className={navigationMenuTriggerStyle()} render={<Link href="#" />}>
            Pricing
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
