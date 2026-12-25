import { ChevronRightIcon, FileTextIcon } from "blode-icons-react";
import { Button } from "@/registry/default/ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/registry/default/ui/item";

export const ItemDemo = () => (
  <div className="flex w-full max-w-md flex-col gap-4">
    <Item variant="outline">
      <ItemContent>
        <ItemTitle>Invoice 1038 is 6 days late</ItemTitle>
        <ItemDescription>Fern &amp; Co owes $960.00</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button size="sm" variant="outline">
          Send reminder
        </Button>
      </ItemActions>
    </Item>
    <Item asChild size="sm" variant="outline">
      <a href="#review">
        <ItemMedia>
          <FileTextIcon className="size-5" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>3 files need your review</ItemTitle>
        </ItemContent>
        <ItemActions>
          <ChevronRightIcon className="size-4" />
        </ItemActions>
      </a>
    </Item>
  </div>
);
