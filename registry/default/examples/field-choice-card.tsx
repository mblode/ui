"use client";

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@/registry/default/ui/field";
import { RadioGroup, RadioGroupItem } from "@/registry/default/ui/radio-group";

const PLANS = [
  { description: "One invoice when the work is done", title: "Fixed price", value: "fixed" },
  { description: "Billed each month from logged time", title: "By the hour", value: "hourly" },
];

export const FieldChoiceCard = () => (
  <FieldSet className="w-full max-w-xs">
    <FieldLegend variant="label">Billing for Halyard</FieldLegend>
    <RadioGroup defaultValue="fixed">
      {PLANS.map(({ description, title, value }) => (
        <FieldLabel htmlFor={`billing-${value}`} key={value}>
          <Field orientation="horizontal">
            <FieldContent>
              <FieldTitle>{title}</FieldTitle>
              <FieldDescription>{description}</FieldDescription>
            </FieldContent>
            <RadioGroupItem id={`billing-${value}`} value={value} />
          </Field>
        </FieldLabel>
      ))}
    </RadioGroup>
  </FieldSet>
);
