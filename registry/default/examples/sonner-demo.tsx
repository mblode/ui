"use client";

import { toast } from "sonner";
import { Button } from "@/registry/default/ui/button";

export const SonnerDemo = () => (
  <Button
    onClick={() =>
      toast("Invoice 1042 archived", {
        action: {
          label: "Undo",
          onClick: () => toast("Invoice 1042 is back in your list"),
        },
        description: "You can restore it from Archive at any time.",
      })
    }
    variant="outline"
  >
    Archive invoice
  </Button>
);
