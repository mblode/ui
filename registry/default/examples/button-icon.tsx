import { CircleFadingArrowUpIcon } from "blode-icons-react";
import { Button } from "@/registry/default/ui/button";

export default function ButtonIcon() {
  return (
    <Button aria-label="Upload" size="icon" variant="outline">
      <CircleFadingArrowUpIcon />
    </Button>
  );
}
