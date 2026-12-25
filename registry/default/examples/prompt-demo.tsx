"use client";

import { Button } from "@/registry/default/ui/button";
import { Prompt } from "@/registry/default/ui/prompt";

export default function PromptDemo() {
  return (
    <div className="flex flex-col items-start gap-2">
      <p className="text-muted-foreground text-sm">
        Deletes every project, file and invoice in Studio.
      </p>
      <Prompt>
        <Prompt.Trigger asChild>
          <Button variant="destructive">Delete workspace</Button>
        </Prompt.Trigger>
        <Prompt.Content>
          <Prompt.Header>
            <Prompt.Title>Delete Studio?</Prompt.Title>
            <Prompt.Description>
              All 6 projects and their invoices will be deleted for everyone. You can’t undo this.
            </Prompt.Description>
          </Prompt.Header>
          <Prompt.Footer>
            <Prompt.Cancel>Keep workspace</Prompt.Cancel>
            <Prompt.Action>Delete workspace</Prompt.Action>
          </Prompt.Footer>
        </Prompt.Content>
      </Prompt>
    </div>
  );
}
