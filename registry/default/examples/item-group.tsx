import { PlusIcon } from "blode-icons-react";
import { Avatar, AvatarFallback } from "@/registry/default/ui/avatar";
import { Button } from "@/registry/default/ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/registry/default/ui/item";

const people = [
  { email: "ada@northwind.com", initials: "AW", name: "Ada Whitfield" },
  { email: "bo@lumenlabs.io", initials: "BN", name: "Bo Nakamura" },
  { email: "cleo@fernco.com", initials: "CM", name: "Cleo Marsh" },
];

export const ItemGroupExample = () => (
  <ItemGroup className="max-w-sm gap-2">
    {people.map((person) => (
      <Item className="flex-nowrap" key={person.name} variant="outline">
        <ItemMedia>
          <Avatar>
            <AvatarFallback>{person.initials}</AvatarFallback>
          </Avatar>
        </ItemMedia>
        <ItemContent className="gap-1">
          <ItemTitle>{person.name}</ItemTitle>
          <ItemDescription>{person.email}</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button
            aria-label={`Invite ${person.name}`}
            className="rounded-full"
            size="icon-sm"
            variant="ghost"
          >
            <PlusIcon />
          </Button>
        </ItemActions>
      </Item>
    ))}
  </ItemGroup>
);
