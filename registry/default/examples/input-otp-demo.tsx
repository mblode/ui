"use client";

import { useState } from "react";

import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/registry/default/ui/input-otp";

export const InputOTPDemo = () => {
  const [value, setValue] = useState("123456");

  return (
    <InputOTP aria-label="One-time code" maxLength={6} onChange={setValue} value={value}>
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  );
};
