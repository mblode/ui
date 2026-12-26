import { Kbd, KbdGroup } from "@/registry/default/ui/kbd";

export const KbdGroupExample = () => (
  <p className="flex items-center gap-1.5 text-muted-foreground text-sm">
    Press
    <KbdGroup>
      <Kbd icon="mod" />
      <Kbd>K</Kbd>
    </KbdGroup>
    to search projects
  </p>
);
