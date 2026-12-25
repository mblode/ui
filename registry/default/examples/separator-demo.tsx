import { Separator } from "@/registry/default/ui/separator";

export default function SeparatorDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4 text-sm">
      <div className="flex flex-col gap-1">
        <div className="font-medium">Northwind redesign</div>
        <div className="text-muted-foreground">New site, launching on 2 April</div>
      </div>
      <Separator />
      <div className="flex h-5 items-center gap-4 text-muted-foreground">
        <span>14 files</span>
        <Separator orientation="vertical" />
        <span>3 members</span>
        <Separator orientation="vertical" />
        <span>62 hours</span>
      </div>
    </div>
  );
}
