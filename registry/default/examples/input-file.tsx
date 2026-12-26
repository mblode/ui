import { Field, FieldLabel } from "@/registry/default/ui/field";
import { Input } from "@/registry/default/ui/input";

export const InputFile = () => (
  <Field>
    <FieldLabel htmlFor="picture">Picture</FieldLabel>
    <Input id="picture" type="file" />
  </Field>
);
