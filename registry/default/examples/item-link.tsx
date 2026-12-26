import { ChevronRightIcon } from "blode-icons-react";
import Link from "next/link";

import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/registry/default/ui/item";

export const ItemLink = () => (
  <Item className="max-w-md" render={<Link href="/docs/components/data-table" />} variant="outline">
    <ItemContent>
      <ItemTitle>Data Table</ItemTitle>
      <ItemDescription>Sort, filter and select rows</ItemDescription>
    </ItemContent>
    <ItemActions>
      <ChevronRightIcon className="size-4" />
    </ItemActions>
  </Item>
);
