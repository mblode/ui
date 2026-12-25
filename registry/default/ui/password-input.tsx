"use client";

import { EyeOpenIcon, EyeSlashIcon } from "blode-icons-react";
import type * as React from "react";
import { useState } from "react";

import { cn } from "cn";
import { IconSwap } from "@/registry/default/ui/icon-swap";
import { Input } from "@/registry/default/ui/input";
import type { InputProps } from "@/registry/default/ui/input";

export interface PasswordInputProps extends Omit<InputProps, "type"> {
  defaultShowPassword?: boolean;
  onShowPasswordChange?: (showPassword: boolean) => void;
  ref?: React.Ref<HTMLInputElement>;
  showPassword?: boolean;
}

export const PasswordInput = ({
  className,
  defaultShowPassword = false,
  disabled,
  onShowPasswordChange,
  ref,
  showPassword: showPasswordProp,
  ...props
}: PasswordInputProps) => {
  const [internalShowPassword, setInternalShowPassword] = useState(defaultShowPassword);
  const isVisible = showPasswordProp ?? internalShowPassword;

  return (
    <Input
      {...props}
      className={cn("pr-10", className)}
      disabled={disabled}
      ref={ref}
      rightControl={
        <button
          aria-label={isVisible ? "Hide password" : "Show password"}
          className="flex h-[var(--field-height)] cursor-pointer items-center justify-center rounded-[min(var(--radius-md),12px)] px-3 text-muted-foreground/70 outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50"
          disabled={disabled}
          onClick={() => {
            const next = !isVisible;
            setInternalShowPassword(next);
            onShowPasswordChange?.(next);
          }}
          type="button"
        >
          <IconSwap
            icons={{
              hidden: <EyeOpenIcon className="size-5" />,
              visible: <EyeSlashIcon className="size-5" />,
            }}
            value={isVisible ? "visible" : "hidden"}
          />
        </button>
      }
      type={isVisible ? "text" : "password"}
    />
  );
};
