import { Plus } from "blode-icons-react";
import { Avatar, AvatarFallback } from "@/registry/default/ui/avatar";
import { Button } from "@/registry/default/ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/registry/default/ui/item";

export const ItemAvatar = () => (
  <div className="flex w-full max-w-lg flex-col gap-6">
    <Item variant="outline">
      <ItemMedia>
        <Avatar className="size-10">
          <AvatarFallback>BN</AvatarFallback>
        </Avatar>
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Bo Nakamura</ItemTitle>
        <ItemDescription>Joined on Monday</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button
          aria-label="Add Bo Nakamura"
          className="rounded-full"
          size="icon-sm"
          variant="outline"
        >
          <Plus />
        </Button>
      </ItemActions>
    </Item>
    <Item variant="outline">
      <ItemMedia>
        <div className="flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background *:data-[slot=avatar]:grayscale">
          <Avatar className="hidden sm:flex">
            <AvatarFallback>AW</AvatarFallback>
          </Avatar>
          <Avatar className="hidden sm:flex">
            <AvatarFallback>CM</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>BN</AvatarFallback>
          </Avatar>
        </div>
      </ItemMedia>
      <ItemContent>
        <ItemTitle>3 people can view this</ItemTitle>
        <ItemDescription>Ada, Bo and Cleo</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button size="sm" variant="outline">
          Invite
        </Button>
      </ItemActions>
    </Item>
  </div>
);
