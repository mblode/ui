"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/registry/default/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/registry/default/ui/field";
import { Input } from "@/registry/default/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/default/ui/popover";

export default function PopoverDemo() {
  const [open, setOpen] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get("email");
    setOpen(false);
    toast(`Invite sent to ${email}`);
  };

  return (
    <Popover onOpenChange={setOpen} open={open}>
      <PopoverTrigger render={<Button variant="outline" />}>Invite</PopoverTrigger>
      <PopoverContent className="w-80">
        <form className="grid gap-4" onSubmit={handleSubmit}>
          <div className="grid gap-1">
            <PopoverTitle className="font-medium">Invite to Northwind redesign</PopoverTitle>
            <PopoverDescription>They’ll see every file and comment.</PopoverDescription>
          </div>
          <Field>
            <FieldLabel htmlFor="invite-email">Email</FieldLabel>
            <Input
              autoComplete="off"
              id="invite-email"
              name="email"
              placeholder="bo@lumenlabs.io"
              required
              type="email"
            />
            <FieldDescription>The link in the invite lasts 7 days.</FieldDescription>
          </Field>
          <Button type="submit">Send invite</Button>
        </form>
      </PopoverContent>
    </Popover>
  );
}
