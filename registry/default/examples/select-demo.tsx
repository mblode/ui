import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/default/ui/select";

const items = [
  { label: "Due on receipt", value: "0" },
  { label: "Due in 7 days", value: "7" },
  { label: "Due in 14 days", value: "14" },
  { label: "Due in 30 days", value: "30" },
  { label: "Due in 60 days", value: "60" },
];

export const SelectDemo = () => (
  <Select defaultValue="14" items={items}>
    <SelectTrigger aria-label="Payment terms" className="w-full max-w-56">
      <SelectValue />
    </SelectTrigger>
    <SelectContent>
      <SelectGroup>
        {items.map((item) => (
          <SelectItem key={item.value} value={item.value}>
            {item.label}
          </SelectItem>
        ))}
      </SelectGroup>
    </SelectContent>
  </Select>
);
