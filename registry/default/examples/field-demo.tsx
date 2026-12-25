import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/registry/default/ui/field";
import { Input } from "@/registry/default/ui/input";

export default function FieldDemo() {
  return (
    <form className="w-full max-w-md">
      <FieldSet>
        <FieldLegend>Bill to</FieldLegend>
        <FieldDescription>Printed at the top of every invoice for this client.</FieldDescription>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="bill-to-company">Company</FieldLabel>
            <Input
              autoComplete="organization"
              defaultValue="Northwind"
              id="bill-to-company"
              name="company"
              required
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="bill-to-email">Accounts email</FieldLabel>
            <Input
              autoComplete="email"
              id="bill-to-email"
              name="email"
              placeholder="accounts@northwind.com"
              type="email"
            />
            <FieldDescription>Reminders go here too.</FieldDescription>
          </Field>
        </FieldGroup>
      </FieldSet>
    </form>
  );
}
