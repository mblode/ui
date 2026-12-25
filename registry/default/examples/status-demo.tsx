import { Status } from "@/registry/default/ui/status";

export default function StatusDemo() {
  return (
    <div className="flex flex-col gap-3">
      <Status live variant="success">
        Operational
      </Status>
      <Status variant="warning">Degraded</Status>
      <Status variant="destructive">Failed</Status>
      <Status>Paused</Status>
    </div>
  );
}
