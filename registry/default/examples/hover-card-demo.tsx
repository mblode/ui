import { Avatar, AvatarFallback } from "@/registry/default/ui/avatar";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/registry/default/ui/hover-card";

export default function HoverCardDemo() {
  return (
    <p className="text-sm">
      Approved by{" "}
      <HoverCard>
        <HoverCardTrigger
          className="rounded-sm font-medium underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring"
          href="#ada-whitfield"
        >
          Ada Whitfield
        </HoverCardTrigger>
        <HoverCardContent className="flex w-64 items-start gap-3">
          <Avatar>
            <AvatarFallback>AW</AvatarFallback>
          </Avatar>
          <div className="grid gap-1 text-sm">
            <div className="font-medium">Ada Whitfield</div>
            <div className="text-muted-foreground">Head of brand at Northwind</div>
            <div className="text-muted-foreground">Usually replies within a day</div>
          </div>
        </HoverCardContent>
      </HoverCard>{" "}
      on 3 March
    </p>
  );
}
