import { ChevronDownIcon } from "blode-icons-react";

import { Button } from "@/registry/default/ui/button";
import { ButtonGroup, ButtonGroupSeparator } from "@/registry/default/ui/button-group";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/registry/default/ui/dropdown-menu";

export const ButtonGroupSplit = () => (
  <ButtonGroup>
    <Button>Send invoice</Button>
    <ButtonGroupSeparator />
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button aria-label="More ways to send" size="icon" />}>
        <ChevronDownIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuItem>Schedule invoice</DropdownMenuItem>
        <DropdownMenuItem>Copy payment link</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  </ButtonGroup>
);
