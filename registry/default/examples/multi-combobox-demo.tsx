"use client";

import type { UseMultipleSelectionStateChange } from "downshift";
import { useCallback, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { useController, useForm } from "react-hook-form";
import type { Control } from "react-hook-form";

import { MultiCombobox } from "@/registry/default/ui/multi-combobox";
import type {
  MultiComboboxOption,
  MultiComboboxRef,
  OnMultiChangeParams,
} from "@/registry/default/ui/multi-combobox";

const people: MultiComboboxOption[] = [
  { id: "ada", label: "Ada Whitfield" },
  { id: "bo", label: "Bo Nakamura" },
  { id: "cleo", label: "Cleo Marsh" },
  { id: "dev", label: "Dev Anand" },
  { id: "esme", label: "Esme Kowalski" },
  { id: "farid", label: "Farid Haddad" },
  { id: "greta", label: "Greta Lindqvist" },
  { id: "hana", label: "Hana Sato" },
];

interface MultiComboboxFormValues {
  reviewers: string[];
}

interface MultiComboboxFieldProps {
  caption?: ReactNode;
  control: Control<MultiComboboxFormValues>;
  create?: boolean;
  disabled?: boolean;
  label?: ReactNode;
  name: "reviewers";
  onChange?: OnMultiChangeParams;
  onInputChange?: (value: string) => void;
  options: MultiComboboxOption[];
  placeholder?: string;
  startOpen?: boolean;
  values?: MultiComboboxOption[] | undefined;
}

const MultiComboboxField = ({
  name,
  label,
  caption,
  options,
  control,
  onInputChange,
  onChange,
  ...props
}: MultiComboboxFieldProps) => {
  const [items, setItems] = useState<MultiComboboxOption[]>(options);
  const { field, fieldState } = useController({
    control,
    name,
  });
  const multiComboboxRef = useRef<MultiComboboxRef>(null);

  const handleInputChange = useCallback(
    (value: string) => {
      const lowerCasedInputValue = value.toLowerCase();
      setItems(
        options.filter(
          (option) => !value || (option.label || "").toLowerCase().includes(lowerCasedInputValue),
        ),
      );

      onInputChange?.(value);
    },
    [options, onInputChange],
  );

  const handleChange = useCallback(
    (changes: UseMultipleSelectionStateChange<MultiComboboxOption>) => {
      field.onBlur();
      field.onChange(
        (changes.selectedItems ?? [])
          .map((item) => item.id)
          .filter((item): item is string => typeof item === "string"),
      );
      onChange?.(changes);
      multiComboboxRef.current?.clearInput();
    },
    [field, onChange],
  );

  const [prevOptions, setPrevOptions] = useState(options);
  if (prevOptions !== options) {
    setPrevOptions(options);
    setItems(options);
  }

  const values = useMemo(() => {
    const fieldValues = field.value ?? [];

    if (!Array.isArray(fieldValues) || fieldValues.length === 0) {
      return;
    }

    return fieldValues.map((value) => {
      const existingOption = options.find((option) => option.id === value);

      if (existingOption) {
        return existingOption;
      }

      return {
        id: value,
        label: String(value),
      };
    });
  }, [field.value, options]);

  return (
    <div className="space-y-2">
      {label ? <p className="font-medium text-sm">{label}</p> : null}
      <MultiCombobox
        ref={multiComboboxRef}
        {...props}
        id={name}
        onChange={handleChange}
        onInputChange={handleInputChange}
        options={items}
        values={values}
      />
      {caption ? <p className="text-muted-foreground text-sm">{caption}</p> : null}
      {fieldState.error?.message ? (
        <p className="text-destructive text-sm">{fieldState.error.message}</p>
      ) : null}
    </div>
  );
};

export default function MultiComboboxDemo() {
  const { control } = useForm<MultiComboboxFormValues>({
    defaultValues: {
      reviewers: [],
    },
  });

  return (
    <MultiComboboxField
      caption="Everyone you add is emailed when you ask for a review."
      control={control}
      label="Reviewers"
      name="reviewers"
      options={people}
      placeholder="Add people"
    />
  );
}
