import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@/registry/default/ui/native-select";

export const NativeSelectGroups = () => (
  <NativeSelect aria-label="Project" defaultValue="northwind-redesign">
    <NativeSelectOptGroup label="Northwind">
      <NativeSelectOption value="northwind-redesign">Website redesign</NativeSelectOption>
      <NativeSelectOption value="northwind-photos">Product photos</NativeSelectOption>
    </NativeSelectOptGroup>
    <NativeSelectOptGroup label="Halyard">
      <NativeSelectOption value="halyard-brand">Brand identity</NativeSelectOption>
      <NativeSelectOption value="halyard-app">Booking app</NativeSelectOption>
    </NativeSelectOptGroup>
  </NativeSelect>
);
