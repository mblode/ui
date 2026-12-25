import { Label } from "@/registry/default/ui/label";
import { Textarea } from "@/registry/default/ui/textarea";

export default function TextareaWithLabel() {
  return (
    <div className="grid w-full gap-3">
      <Label htmlFor="textarea-with-label">Your message</Label>
      <Textarea id="textarea-with-label" placeholder="Type your message here." />
    </div>
  );
}
