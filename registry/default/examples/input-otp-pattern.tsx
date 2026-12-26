"use client";

import { REGEXP_ONLY_DIGITS } from "input-otp";
import { Field, FieldLabel } from "@/registry/default/ui/field";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/registry/default/ui/input-otp";

export const InputOTPPattern = () => (
  <Field className="w-fit">
    <FieldLabel htmlFor="digits-only">Security code</FieldLabel>
    <InputOTP id="digits-only" maxLength={6} pattern={REGEXP_ONLY_DIGITS}>
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  </Field>
);
