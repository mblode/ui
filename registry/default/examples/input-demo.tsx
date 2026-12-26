import { Field, FieldLabel } from "@/registry/default/ui/field";
import { Input } from "@/registry/default/ui/input";

export const InputDemo = () => (
  <Field>
    <FieldLabel htmlFor="input-demo-api-key">API key</FieldLabel>
    <Input id="input-demo-api-key" placeholder="sk-…" type="password" />
  </Field>
);
