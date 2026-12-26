import { Button } from "@/registry/default/ui/button";

export const ButtonVariants = () => (
  <div className="flex flex-wrap items-center justify-center gap-2">
    <Button>Default</Button>
    <Button variant="secondary">Secondary</Button>
    <Button variant="outline">Outline</Button>
    <Button variant="ghost">Ghost</Button>
    <Button variant="link">Link</Button>
    <Button variant="destructive">Destructive</Button>
  </div>
);
