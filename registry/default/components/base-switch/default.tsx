import { Label } from "@/registry/default/ui/base-label";
import { Switch } from "@/registry/default/ui/switch/base";

export default function SwitchDemo() {
  return (
    <div className="flex items-center space-x-2">
      <Switch id="auto-update" defaultChecked />
      <Label htmlFor="auto-update">Base UI Switch</Label>
    </div>
  );
}
