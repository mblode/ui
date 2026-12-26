import { ArrowUpRightIcon } from "blode-icons-react";

import { Button } from "@/registry/default/ui/button";

export const ButtonSize = () => (
  <div className="flex flex-col items-start gap-3">
    <div className="flex items-center gap-2">
      <Button size="xs" variant="outline">
        Extra small
      </Button>
      <Button aria-label="Open project" size="icon-xs" variant="outline">
        <ArrowUpRightIcon />
      </Button>
    </div>
    <div className="flex items-center gap-2">
      <Button size="sm" variant="outline">
        Small
      </Button>
      <Button aria-label="Open project" size="icon-sm" variant="outline">
        <ArrowUpRightIcon />
      </Button>
    </div>
    <div className="flex items-center gap-2">
      <Button variant="outline">Default</Button>
      <Button aria-label="Open project" size="icon" variant="outline">
        <ArrowUpRightIcon />
      </Button>
    </div>
    <div className="flex items-center gap-2">
      <Button size="lg" variant="outline">
        Large
      </Button>
      <Button aria-label="Open project" size="icon-lg" variant="outline">
        <ArrowUpRightIcon />
      </Button>
    </div>
    <Button size="input" variant="outline">
      Input
    </Button>
  </div>
);
