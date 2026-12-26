"use client";

import {
  ArchiveIcon,
  ArrowLeftIcon,
  CalendarPlusIcon,
  MoreHorizontalIcon,
  Trash2Icon,
} from "blode-icons-react";

import { Button } from "@/registry/default/ui/button";
import { ButtonGroup } from "@/registry/default/ui/button-group";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/registry/default/ui/dropdown-menu";

export const ButtonGroupDemo = () => (
  <ButtonGroup>
    <ButtonGroup className="hidden sm:flex">
      <Button aria-label="Back to invoices" size="icon" variant="outline">
        <ArrowLeftIcon />
      </Button>
    </ButtonGroup>
    <ButtonGroup>
      <Button variant="outline">Edit</Button>
      <Button variant="outline">Duplicate</Button>
    </ButtonGroup>
    <ButtonGroup>
      <Button variant="outline">Send reminder</Button>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={<Button aria-label="More invoice actions" size="icon" variant="outline" />}
        >
          <MoreHorizontalIcon />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuItem>
            <CalendarPlusIcon />
            Schedule reminder
          </DropdownMenuItem>
          <DropdownMenuItem>
            <ArchiveIcon />
            Archive invoice
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive">
            <Trash2Icon />
            Delete invoice
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
  </ButtonGroup>
);
