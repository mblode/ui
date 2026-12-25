"use client";

import { useState } from "react";

import { Button } from "@/registry/default/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/registry/default/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/default/ui/popover";

interface Status {
  label: string;
  value: string;
}

const statuses: Status[] = [
  {
    label: "Backlog",
    value: "backlog",
  },
  {
    label: "Todo",
    value: "todo",
  },
  {
    label: "In Progress",
    value: "in progress",
  },
  {
    label: "Done",
    value: "done",
  },
  {
    label: "Canceled",
    value: "canceled",
  },
];

export default function ComboboxPopover() {
  const [open, setOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<Status | null>(null);

  return (
    <div className="flex items-center space-x-4">
      <p className="text-muted-foreground text-sm">Status</p>
      <Popover onOpenChange={setOpen} open={open}>
        <PopoverTrigger asChild>
          <Button className="w-[150px] justify-start" variant="outline">
            {selectedStatus ? selectedStatus.label : <>+ Set status</>}
          </Button>
        </PopoverTrigger>
        <PopoverContent aria-label="Change status" align="start" className="p-0" side="right">
          <Command>
            <CommandInput aria-label="Status" placeholder="Change status..." />
            <CommandList>
              <CommandEmpty>No results found.</CommandEmpty>
              <CommandGroup>
                {statuses.map((status) => (
                  <CommandItem
                    key={status.value}
                    onSelect={(value) => {
                      setSelectedStatus(
                        statuses.find((priority) => priority.value === value) || null,
                      );
                      setOpen(false);
                    }}
                    value={status.value}
                  >
                    {status.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
}
