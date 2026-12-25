import { Progress } from "@/registry/default/ui/progress";

export default function ProgressIndeterminate() {
  return (
    <div className="grid w-full max-w-sm gap-3 text-sm">
      <span className="font-medium">Exporting invoices</span>
      <Progress aria-label="Exporting invoices" value={null} />
    </div>
  );
}
