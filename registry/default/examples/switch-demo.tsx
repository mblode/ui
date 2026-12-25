import { Field, FieldContent, FieldDescription, FieldLabel } from "@/registry/default/ui/field";
import { Switch } from "@/registry/default/ui/switch";

export const SwitchDemo = () => (
  <Field className="max-w-sm" orientation="horizontal">
    <FieldContent>
      <FieldLabel htmlFor="auto-reminders">Automatic reminders</FieldLabel>
      <FieldDescription>Email clients 3 days after an invoice is due.</FieldDescription>
    </FieldContent>
    <Switch defaultChecked id="auto-reminders" />
  </Field>
);
