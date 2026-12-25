import { Label } from "@/registry/default/ui/label";
import { Textarea } from "@/registry/default/ui/textarea";

export default function TextareaWithText() {
  return (
    <div className="grid w-full gap-3">
      <Label htmlFor="textarea-with-text">Your message</Label>
      <Textarea
        aria-describedby="textarea-with-text-description"
        id="textarea-with-text"
        placeholder="Type your message here."
      />
      <p className="text-muted-foreground text-sm" id="textarea-with-text-description">
        Your message goes to the support team.
      </p>
    </div>
  );
}
