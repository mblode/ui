"use client";

import { ChevronsUpDown } from "blode-icons-react";
import { useState } from "react";
import { Button } from "@/registry/default/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/registry/default/ui/collapsible";

export default function CollapsibleDemo() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Collapsible className="flex w-full max-w-sm flex-col" onOpenChange={setIsOpen} open={isOpen}>
      <div className="mb-2 flex items-center justify-between gap-4 pl-4">
        <h4 className="font-semibold text-sm">Invoice 1042</h4>
        <CollapsibleTrigger render={<Button className="size-8" size="icon" variant="ghost" />}>
          <ChevronsUpDown />
          <span className="sr-only">Toggle invoice details</span>
        </CollapsibleTrigger>
      </div>
      <div className="flex items-center justify-between rounded-md border px-4 py-2 text-sm">
        <span className="text-muted-foreground">Status</span>
        <span className="font-medium">Paid</span>
      </div>
      <CollapsibleContent className="flex flex-col gap-2 pt-2">
        <div className="rounded-md border px-4 py-2 text-sm">
          <p className="font-medium">Billed to</p>
          <p className="text-muted-foreground">Northwind, 100 Market St</p>
        </div>
        <div className="rounded-md border px-4 py-2 text-sm">
          <p className="font-medium">Work</p>
          <p className="text-muted-foreground">Homepage redesign, brand guidelines</p>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
