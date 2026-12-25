"use client";

import { ChevronDownIcon } from "blode-icons-react";
import { Avatar, AvatarFallback } from "@/registry/default/ui/avatar";
import { Button } from "@/registry/default/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/registry/default/ui/dropdown-menu";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/registry/default/ui/item";

const people = [
  { email: "ada@northwind.com", initials: "AW", name: "Ada Whitfield" },
  { email: "bo@lumenlabs.io", initials: "BN", name: "Bo Nakamura" },
  { email: "cleo@fernco.com", initials: "CM", name: "Cleo Marsh" },
];

export const ItemDropdown = () => (
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button variant="outline">
        Assign to <ChevronDownIcon />
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" className="w-48">
      <DropdownMenuGroup>
        {people.map((person) => (
          <DropdownMenuItem key={person.name}>
            <Item className="w-full p-2" size="sm">
              <ItemMedia>
                <Avatar className="size-[--spacing(6.5)]">
                  <AvatarFallback>{person.initials}</AvatarFallback>
                </Avatar>
              </ItemMedia>
              <ItemContent className="gap-0">
                <ItemTitle>{person.name}</ItemTitle>
                <ItemDescription className="leading-none">{person.email}</ItemDescription>
              </ItemContent>
            </Item>
          </DropdownMenuItem>
        ))}
      </DropdownMenuGroup>
    </DropdownMenuContent>
  </DropdownMenu>
);
