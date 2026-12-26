"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import { Button } from "@/registry/default/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/default/ui/dialog";
import { Field, FieldGroup, FieldLabel } from "@/registry/default/ui/field";
import { Input } from "@/registry/default/ui/input";

export const DialogDemo = () => {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("Northwind redesign");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setName(String(new FormData(event.currentTarget).get("project")));
    setOpen(false);
  };

  return (
    <div className="flex w-full max-w-sm items-center justify-between gap-4 rounded-xl bg-card p-4 ring-1 ring-foreground/10">
      <div className="min-w-0 truncate font-medium text-sm">{name}</div>
      <Dialog onOpenChange={setOpen} open={open}>
        <DialogTrigger render={<Button size="sm" variant="outline" />}>Rename</DialogTrigger>
        <DialogContent className="sm:max-w-sm">
          {/* The form sits inside the content. Around the trigger it would be left
              behind when the dialog portals, and the button would submit nothing. */}
          <form className="grid gap-6" onSubmit={handleSubmit}>
            <DialogHeader>
              <DialogTitle>Rename project</DialogTitle>
              <DialogDescription>Links to the project keep working.</DialogDescription>
            </DialogHeader>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="project-name">Project name</FieldLabel>
                <Input
                  autoComplete="off"
                  defaultValue={name}
                  id="project-name"
                  name="project"
                  required
                />
              </Field>
            </FieldGroup>
            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
              <Button type="submit">Rename project</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};
