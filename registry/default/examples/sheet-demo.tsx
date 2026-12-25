import { Button } from "@/registry/default/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/registry/default/ui/field";
import { Input } from "@/registry/default/ui/input";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/registry/default/ui/sheet";
import { Textarea } from "@/registry/default/ui/textarea";

export default function SheetDemo() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>Edit invoice 1042</SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Invoice 1042</SheetTitle>
          <SheetDescription>
            Northwind has already seen this. Changes send a new copy.
          </SheetDescription>
        </SheetHeader>
        <FieldGroup className="flex-1 overflow-y-auto px-4 py-1">
          <Field>
            <FieldLabel htmlFor="invoice-po">Purchase order</FieldLabel>
            <Input defaultValue="NW-2207" id="invoice-po" name="purchase-order" />
          </Field>
          <Field>
            <FieldLabel htmlFor="invoice-note">Note to client</FieldLabel>
            <Textarea
              defaultValue="Covers design and build through February."
              id="invoice-note"
              name="note"
            />
            <FieldDescription>Shown above the total.</FieldDescription>
          </Field>
        </FieldGroup>
        <SheetFooter>
          <Button>Save and resend</Button>
          <SheetClose render={<Button variant="outline" />}>Cancel</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
