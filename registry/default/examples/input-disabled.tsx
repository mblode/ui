import { Field, FieldDescription, FieldLabel } from "@/registry/default/ui/field";
import { Input } from "@/registry/default/ui/input";

export const InputDisabled = () => (
  <Field data-disabled>
    <FieldLabel htmlFor="input-demo-disabled">Email</FieldLabel>
    <Input disabled id="input-demo-disabled" defaultValue="ada@northwind.com" type="email" />
    <FieldDescription>Only the workspace owner can change this.</FieldDescription>
  </Field>
);
