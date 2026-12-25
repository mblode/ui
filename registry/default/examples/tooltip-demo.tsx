import { ArchiveIcon, CopyIcon, LinkIcon } from "blode-icons-react";
import { Button } from "@/registry/default/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/registry/default/ui/tooltip";

const actions = [
  { icon: <LinkIcon />, label: "Copy link" },
  { icon: <CopyIcon />, label: "Duplicate" },
  { icon: <ArchiveIcon />, label: "Archive" },
];

export const TooltipDemo = () => (
  // One provider for the row: the first tooltip waits, its neighbours open at once.
  <TooltipProvider delay={400}>
    <div className="flex gap-1">
      {actions.map(({ icon, label }) => (
        <Tooltip key={label}>
          <TooltipTrigger render={<Button aria-label={label} size="icon" variant="ghost" />}>
            {icon}
          </TooltipTrigger>
          <TooltipContent>{label}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  </TooltipProvider>
);
