import { DownloadIcon } from "blode-icons-react";
import { Button } from "@/registry/default/ui/button";

export default function ButtonDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button>Send invoice</Button>
      <Button variant="outline">Save draft</Button>
      <Button aria-label="Download PDF" size="icon" variant="ghost">
        <DownloadIcon />
      </Button>
    </div>
  );
}
