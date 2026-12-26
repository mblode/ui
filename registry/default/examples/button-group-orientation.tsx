import { MinusIcon, PlusIcon } from "blode-icons-react";

import { Button } from "@/registry/default/ui/button";
import { ButtonGroup } from "@/registry/default/ui/button-group";

export const ButtonGroupOrientation = () => (
  <ButtonGroup aria-label="Zoom" orientation="vertical">
    <Button aria-label="Zoom in" size="icon" variant="outline">
      <PlusIcon />
    </Button>
    <Button aria-label="Zoom out" size="icon" variant="outline">
      <MinusIcon />
    </Button>
  </ButtonGroup>
);
