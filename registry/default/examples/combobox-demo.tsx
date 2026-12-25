"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/registry/default/ui/combobox";

const clients = ["Fern & Co", "Halyard", "Juniper Coffee", "Lumen Labs", "Northwind"] as const;

export default function ComboboxBasic() {
  return (
    <Combobox items={clients}>
      <ComboboxInput aria-label="Client" placeholder="Select a client" />
      <ComboboxContent>
        <ComboboxEmpty>No clients match. Check the spelling.</ComboboxEmpty>
        <ComboboxList>
          {(item) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
