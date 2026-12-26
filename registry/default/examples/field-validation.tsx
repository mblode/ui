"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/registry/default/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/registry/default/ui/field";
import { Input } from "@/registry/default/ui/input";
import { Textarea } from "@/registry/default/ui/textarea";

const schema = z.object({
  email: z.email("Enter an email address, such as ada@northwind.com."),
  note: z.string().max(140, "Keep the note under 140 characters."),
});

type Values = z.infer<typeof schema>;

export const FieldValidation = () => {
  const form = useForm<Values>({
    defaultValues: { email: "", note: "" },
    resolver: zodResolver(schema),
  });

  return (
    <form
      className="w-full max-w-sm"
      noValidate
      onSubmit={form.handleSubmit(({ email }) => toast.success(`Invoice sent to ${email}`))}
    >
      <FieldGroup>
        <Controller
          control={form.control}
          name="email"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="invoice-email">Send to</FieldLabel>
              <Input
                {...field}
                aria-describedby={fieldState.invalid ? "invoice-email-error" : undefined}
                aria-invalid={fieldState.invalid}
                id="invoice-email"
                placeholder="ada@northwind.com"
                type="email"
              />
              <FieldError errors={[fieldState.error]} id="invoice-email-error" />
            </Field>
          )}
        />
        <Controller
          control={form.control}
          name="note"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="invoice-note">Note</FieldLabel>
              <Textarea {...field} aria-invalid={fieldState.invalid} id="invoice-note" />
              <FieldDescription>Shown above the invoice total</FieldDescription>
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />
        <Button size="input" type="submit">
          Send invoice
        </Button>
      </FieldGroup>
    </form>
  );
};
