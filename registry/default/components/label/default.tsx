import { Checkbox } from "@/registry/default/ui/checkbox/base";
import { Label } from "@/registry/default/ui/label/base";

export default function Component() {
  return (
    <div>
      <div className="flex items-center space-x-2">
        <Checkbox id="terms" />
        <Label htmlFor="terms">Accept terms and conditions</Label>
      </div>
    </div>
  );
}
