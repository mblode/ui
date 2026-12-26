import { FolderIcon } from "blode-icons-react";

import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/registry/default/ui/item";

const VARIANTS = [
  { description: "No fill or border", title: "Default", variant: "default" },
  { description: "A border, for items on their own", title: "Outline", variant: "outline" },
  { description: "A quiet fill, for secondary items", title: "Muted", variant: "muted" },
] as const;

export const ItemVariant = () => (
  <div className="flex w-full max-w-md flex-col gap-4">
    {VARIANTS.map(({ description, title, variant }) => (
      <Item key={variant} variant={variant}>
        <ItemMedia variant="icon">
          <FolderIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{title}</ItemTitle>
          <ItemDescription>{description}</ItemDescription>
        </ItemContent>
      </Item>
    ))}
  </div>
);
