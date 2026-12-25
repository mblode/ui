"use client";

import { useId } from "react";

import { Checkbox } from "@/registry/default/ui/checkbox";
import { CheckboxGroup, CheckboxGroupLabel } from "@/registry/default/ui/checkbox-group";

const sections = [
  { label: "Hours logged", value: "hours" },
  { label: "Invoices sent", value: "invoices" },
  { label: "Files approved", value: "files" },
];

export const CheckboxGroupDemo = () => {
  const id = useId();

  return (
    <CheckboxGroup
      aria-labelledby={id}
      className="w-full max-w-xs"
      defaultValue={["hours", "invoices"]}
    >
      <CheckboxGroupLabel id={id}>Include in the weekly report</CheckboxGroupLabel>

      {sections.map(({ label, value }) => (
        <div className="flex items-center gap-2 font-normal text-sm" key={value}>
          <Checkbox id={`${id}-${value}`} name="report" value={value} />
          <label htmlFor={`${id}-${value}`}>{label}</label>
        </div>
      ))}
    </CheckboxGroup>
  );
};
