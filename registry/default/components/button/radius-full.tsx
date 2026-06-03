import { Button } from "@/registry/default/ui/button/base";
import { CalendarCheck } from "lucide-react";

export default function Component() {
  return (
    <div className="flex items-center gap-4">
      <Button variant="outline" shape="round">
        Circle button
      </Button>
      <Button variant="outline" size="icon" shape="round">
        <CalendarCheck />
      </Button>
    </div>
  );
}
