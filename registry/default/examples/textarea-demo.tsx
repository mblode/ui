import { Field, FieldDescription, FieldLabel } from "@/registry/default/ui/field";
import { Textarea } from "@/registry/default/ui/textarea";

export default function TextareaDemo() {
  return (
    <Field className="max-w-md">
      <FieldLabel htmlFor="textarea-feedback">What should change?</FieldLabel>
      <Textarea
        id="textarea-feedback"
        name="feedback"
        placeholder="Point to a section and say what it should do instead."
      />
      <FieldDescription>Cleo gets this as soon as you send it.</FieldDescription>
    </Field>
  );
}
