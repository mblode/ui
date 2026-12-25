"use client";

import { Checkbox } from "@/registry/default/ui/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/registry/default/ui/field";

export default function CheckboxDemo() {
  return (
    <FieldSet className="w-full max-w-sm">
      <FieldLegend>Email me when</FieldLegend>
      <FieldGroup className="gap-5">
        <Field orientation="horizontal">
          <Checkbox defaultChecked id="notify-paid" name="notify-paid" />
          <FieldLabel htmlFor="notify-paid">An invoice is paid</FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <Checkbox defaultChecked id="notify-comment" name="notify-comment" />
          <FieldContent>
            <FieldLabel htmlFor="notify-comment">Someone comments on my files</FieldLabel>
            <FieldDescription>One email an hour at most, however many comments.</FieldDescription>
          </FieldContent>
        </Field>
        <Field data-disabled orientation="horizontal">
          <Checkbox disabled id="notify-budget" name="notify-budget" />
          <FieldContent>
            <FieldLabel htmlFor="notify-budget">A project nears its budget</FieldLabel>
            <FieldDescription>Set a budget on a project to turn this on.</FieldDescription>
          </FieldContent>
        </Field>
      </FieldGroup>
    </FieldSet>
  );
}
