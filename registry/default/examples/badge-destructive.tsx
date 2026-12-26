import { Badge } from "@/registry/default/ui/badge";

export const BadgeStatusColors = () => (
  <div className="flex flex-wrap gap-2">
    <Badge variant="success">Paid</Badge>
    <Badge variant="warning">Due soon</Badge>
    <Badge variant="destructive">Overdue</Badge>
  </div>
);
