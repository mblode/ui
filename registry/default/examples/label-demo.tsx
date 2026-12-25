import { Checkbox } from "@/registry/default/ui/checkbox";
import { Label } from "@/registry/default/ui/label";

export default function LabelDemo() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox defaultChecked id="send-copy" />
      <Label htmlFor="send-copy">Send me a copy of this invoice</Label>
    </div>
  );
}
