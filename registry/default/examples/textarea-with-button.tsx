import { Button } from "@/registry/default/ui/button";
import { Textarea } from "@/registry/default/ui/textarea";

export const TextareaButton = () => (
  <div className="grid w-full gap-2">
    <Textarea aria-label="Message" placeholder="Type your message here." />
    <Button>Send message</Button>
  </div>
);
