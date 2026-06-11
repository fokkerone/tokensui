import { Button } from "@/registry/default/ui/button/base";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/registry/default/ui/tooltip/base";
import { Info } from "lucide-react";
import "@/registry/default/ui/tooltip/tokens.css";
export default function BaseTooltipDemo() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger
          render={<Button>Base Tooltip-Trigger</Button>}
        ></TooltipTrigger>
        <TooltipContent>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
