import { Field, FieldContent, FieldDescription, FieldLabel } from "@/registry/default/ui/field";
import { Switch } from "@/registry/default/ui/switch";

export const FieldSwitch = () => (
  <Field className="max-w-sm" orientation="horizontal">
    <FieldContent>
      <FieldLabel htmlFor="auto-reminders">Automatic reminders</FieldLabel>
      <FieldDescription>Emails the client three days after the due date</FieldDescription>
    </FieldContent>
    <Switch defaultChecked id="auto-reminders" />
  </Field>
);
