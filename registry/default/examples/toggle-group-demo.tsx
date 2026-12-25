import { Bold, Italic, Underline } from "blode-icons-react";
import { ToggleGroup, ToggleGroupItem } from "@/registry/default/ui/toggle-group";

export const ToggleGroupDemo = () => (
  <ToggleGroup aria-label="Text style" multiple variant="outline">
    <ToggleGroupItem aria-label="Bold" value="bold">
      <Bold />
    </ToggleGroupItem>
    <ToggleGroupItem aria-label="Italic" value="italic">
      <Italic />
    </ToggleGroupItem>
    <ToggleGroupItem aria-label="Underline" value="underline">
      <Underline />
    </ToggleGroupItem>
  </ToggleGroup>
);
