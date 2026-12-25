import { NativeSelect, NativeSelectOption } from "@/registry/default/ui/native-select";

export const NativeSelectInvalid = () => (
  <NativeSelect aria-label="Fruit" aria-invalid="true">
    <NativeSelectOption value="">Error state</NativeSelectOption>
    <NativeSelectOption value="apple">Apple</NativeSelectOption>
    <NativeSelectOption value="banana">Banana</NativeSelectOption>
    <NativeSelectOption value="blueberry">Blueberry</NativeSelectOption>
  </NativeSelect>
);
