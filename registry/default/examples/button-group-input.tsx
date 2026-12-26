import { SearchIcon } from "blode-icons-react";
import { Button } from "@/registry/default/ui/button";
import { ButtonGroup } from "@/registry/default/ui/button-group";
import { Input } from "@/registry/default/ui/input";

export default function ButtonGroupInput() {
  return (
    <ButtonGroup>
      <Input aria-label="Search clients" placeholder="Search clients…" />
      <Button aria-label="Search" size="input" variant="outline">
        <SearchIcon />
      </Button>
    </ButtonGroup>
  );
}
