"use client";

import { useState } from "react";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupTextarea,
} from "@/registry/default/ui/input-group";

const LIMIT = 280;

export const InputGroupTextareaExample = () => {
  const [note, setNote] = useState("");

  return (
    <InputGroup className="max-w-md">
      <InputGroupTextarea
        aria-label="Note to Northwind"
        maxLength={LIMIT}
        onChange={(event) => setNote(event.target.value)}
        placeholder="Add a note to Northwind’s invoice"
        value={note}
      />
      <InputGroupAddon align="block-end">
        <InputGroupText className="tabular-figures">{LIMIT - note.length} left</InputGroupText>
        <InputGroupButton className="ml-auto" size="sm" variant="default">
          Add note
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
};
