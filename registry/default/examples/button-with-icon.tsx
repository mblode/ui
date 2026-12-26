import { ArrowRightIcon, PlusIcon } from "blode-icons-react";

import { Button } from "@/registry/default/ui/button";

export const ButtonWithIcon = () => (
  <div className="flex flex-wrap justify-center gap-2">
    <Button variant="outline">
      <PlusIcon data-icon="inline-start" />
      New invoice
    </Button>
    <Button variant="outline">
      Review invoice
      <ArrowRightIcon data-icon="inline-end" />
    </Button>
  </div>
);
