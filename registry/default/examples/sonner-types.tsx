"use client";

import { toast } from "sonner";

import { Button } from "@/registry/default/ui/button";

const wait = (ms: number) =>
  // oxlint-disable-next-line promise/avoid-new -- setTimeout has no promise of its own
  new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });

const TYPES = [
  { label: "Default", show: () => toast("Draft saved") },
  { label: "Success", show: () => toast.success("Invoice sent to Northwind") },
  { label: "Info", show: () => toast.info("Lumen Labs opened the invoice") },
  { label: "Warning", show: () => toast.warning("Fern & Co’s invoice is due tomorrow") },
  { label: "Error", show: () => toast.error("Couldn’t send the invoice. Try again.") },
  {
    label: "Promise",
    show: () =>
      toast.promise(wait(2000), {
        error: "Couldn’t export the invoice. Try again.",
        loading: "Exporting invoice…",
        success: "Invoice exported",
      }),
  },
];

export const SonnerTypes = () => (
  <div className="flex flex-wrap justify-center gap-2">
    {TYPES.map(({ label, show }) => (
      <Button key={label} onClick={show} variant="outline">
        {label}
      </Button>
    ))}
  </div>
);
