import { Checkbox } from "@/registry/default/ui/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/registry/default/ui/field";

export const CheckboxDescription = () => (
  <FieldGroup className="mx-auto w-72">
    <Field orientation="horizontal">
      <Checkbox defaultChecked id="attach-pdf" name="attach-pdf" />
      <FieldContent>
        <FieldLabel htmlFor="attach-pdf">Attach a PDF</FieldLabel>
        <FieldDescription>Clients can read it without opening the link.</FieldDescription>
      </FieldContent>
    </Field>
  </FieldGroup>
);
