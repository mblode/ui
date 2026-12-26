import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/registry/default/ui/input-group";

export const InputGroupTextExample = () => (
  <div className="grid w-full max-w-sm gap-4">
    <InputGroup>
      <InputGroupAddon>
        <InputGroupText>$</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput aria-label="Hourly rate" inputMode="decimal" placeholder="120" />
      <InputGroupAddon align="inline-end">
        <InputGroupText>per hour</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
    <InputGroup>
      <InputGroupAddon>
        <InputGroupText>https://</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput aria-label="Website" className="pl-0.5!" placeholder="northwind.com" />
    </InputGroup>
  </div>
);
