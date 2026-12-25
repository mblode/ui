import { NativeSelect, NativeSelectOption } from "@/registry/default/ui/native-select";

export default function NativeSelectDemo() {
  return (
    <NativeSelect aria-label="Project status" defaultValue="in-progress">
      <NativeSelectOption value="planned">Planned</NativeSelectOption>
      <NativeSelectOption value="in-progress">In progress</NativeSelectOption>
      <NativeSelectOption value="in-review">In review</NativeSelectOption>
      <NativeSelectOption value="done">Done</NativeSelectOption>
    </NativeSelect>
  );
}
