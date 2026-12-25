"use client";

import { CheckIcon, ChevronGrabberVerticalIcon, CircleXFilledIcon } from "blode-icons-react";
import * as React from "react";
import * as RPNInput from "react-phone-number-input";
import flags from "react-phone-number-input/flags";

import { cn } from "cn";

import { Button } from "@/registry/default/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/registry/default/ui/command";
import { Input } from "@/registry/default/ui/input";
import type { InputProps } from "@/registry/default/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/default/ui/popover";

interface CountrySelectOption {
  label: string;
  value?: RPNInput.Country;
}

interface CountrySelectProps {
  disabled?: boolean;
  onChange: (value?: RPNInput.Country) => void;
  options: CountrySelectOption[];
  readOnly?: boolean;
  value?: RPNInput.Country;
}

export type PhoneInputProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "onChange" | "value"
> &
  Omit<RPNInput.Props<typeof RPNInput.default>, "onChange"> & {
    clearable?: boolean;
    clearClassName?: string;
    fallbackCountry?: RPNInput.Country;
    onChange?: (value: RPNInput.Value | "") => void;
    onClear?: () => void;
    ref?: React.Ref<React.ComponentRef<typeof RPNInput.default>>;
  };

const PhoneNumberInput = RPNInput.default;

const FlagComponent = ({
  country,
  countryName,
}: {
  country?: RPNInput.Country;
  countryName: string;
}) => {
  const Flag = country ? flags[country] : undefined;

  return (
    <span className="flex h-4 w-6 overflow-hidden rounded-xs bg-foreground/20 [&_svg]:size-full!">
      {Flag ? <Flag title={countryName} /> : null}
    </span>
  );
};

const InputComponent = ({
  className,
  inputClassName,
  ref,
  ...props
}: InputProps & { inputClassName?: string; ref?: React.Ref<HTMLInputElement> }) => (
  <Input className={cn("rounded-s-none!", className, inputClassName)} ref={ref} {...props} />
);

const CountrySelect = ({
  disabled: isDisabled,
  onChange,
  options,
  readOnly,
  value,
}: CountrySelectProps) => {
  // A read-only number must not be rewritten by picking another country.
  const disabled = isDisabled || readOnly;
  const selectedCountryLabel =
    options.find((option) => option.value === value)?.label ?? "Select country";

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            aria-label={selectedCountryLabel}
            className="phone-input-country-select-button gap-1 rounded-e-none! border-r-0 px-3"
            disabled={disabled}
            size="input"
            type="button"
            variant="input"
          />
        }
      >
        <FlagComponent country={value} countryName={selectedCountryLabel} />
        <ChevronGrabberVerticalIcon
          className={cn("-mr-2 h-4 w-4 opacity-50", disabled ? "hidden" : "opacity-100")}
        />
      </PopoverTrigger>
      <PopoverContent className="w-[300px] p-0">
        <Command>
          <CommandInput aria-label="Search country" placeholder="Search country..." />
          <CommandList className="max-h-72" onWheel={(event) => event.stopPropagation()}>
            <CommandEmpty>No country found.</CommandEmpty>
            <CommandGroup>
              {options.map((option) => {
                if (!option.value) {
                  return null;
                }

                return (
                  <CommandItem
                    className="gap-2"
                    key={option.value}
                    onSelect={() => onChange(option.value)}
                  >
                    <FlagComponent country={option.value} countryName={option.label} />
                    <span className="flex-1 text-sm">{option.label}</span>
                    <span className="text-foreground/50 text-sm">
                      +{RPNInput.getCountryCallingCode(option.value)}
                    </span>
                    <CheckIcon
                      className={cn(
                        "ml-auto h-4 w-4",
                        option.value === value ? "opacity-100" : "opacity-0",
                      )}
                    />
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

const PhoneInput = ({
  className,
  clearClassName,
  clearable,
  defaultCountry,
  fallbackCountry = "US",
  onChange,
  onClear,
  placeholder = "Enter phone number",
  ref,
  ...props
}: PhoneInputProps) => {
  const hasValue = Boolean(props.value);

  const handleChange = React.useCallback(
    (value?: RPNInput.Value) => {
      onChange?.(value ?? "");
    },
    [onChange],
  );

  const handleClear = React.useCallback(() => {
    onClear?.();

    if (!onClear) {
      onChange?.("");
    }
  }, [onClear, onChange]);

  return (
    <div className="relative">
      <PhoneNumberInput
        className="flex"
        countrySelectComponent={CountrySelect}
        defaultCountry={defaultCountry ?? fallbackCountry}
        flagComponent={FlagComponent}
        inputClassName={className}
        inputComponent={InputComponent}
        onChange={handleChange}
        placeholder={placeholder}
        ref={ref}
        {...props}
        // The library keeps `undefined` for empty. An empty string reads to it as
        // an outside reset, which puts the country back to the default.
        value={props.value || undefined}
      />

      {clearable && hasValue ? (
        <div className="absolute top-0 right-0 flex flex-row gap-1 pr-3">
          <button
            aria-label="clear input"
            className={cn(
              "flex h-[var(--field-height)] cursor-pointer items-center justify-center p-0! text-muted-foreground",
              clearClassName,
            )}
            onClick={handleClear}
            tabIndex={-1}
            type="button"
          >
            <CircleXFilledIcon className="size-5 text-muted-foreground/50" />
          </button>
        </div>
      ) : null}
    </div>
  );
};

export { PhoneInput };
