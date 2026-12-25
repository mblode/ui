"use client";

import { useId } from "react";

import { Label } from "@/registry/default/ui/label";
import { RadioGroup, RadioGroupItem } from "@/registry/default/ui/radio-group";

const options = [
  { label: "On the due date", value: "due" },
  { label: "3 days after it’s due", value: "late" },
  { label: "Every week until it’s paid", value: "weekly" },
];

export const RadioGroupDemo = () => {
  const id = useId();

  return (
    <div className="grid w-fit gap-4">
      <div className="font-medium text-sm" id={id}>
        Remind the client
      </div>
      <RadioGroup aria-labelledby={id} defaultValue="late">
        {options.map(({ label, value }) => (
          <div className="flex items-center gap-3" key={value}>
            <RadioGroupItem id={`${id}-${value}`} value={value} />
            <Label className="font-normal" htmlFor={`${id}-${value}`}>
              {label}
            </Label>
          </div>
        ))}
      </RadioGroup>
    </div>
  );
};
