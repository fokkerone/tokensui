import { Button } from "@/registry/default/ui/button/radix";
import "@/registry/default/ui/button/tokens.css";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/registry/default/ui/tooltip/radix";
import { Info } from "lucide-react";

export default function TooltipDemo() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline" data-slot="button">
            <Info className="h-4 w-4" />
            Radix-Tooltip
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>Get more information about this feature.</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
