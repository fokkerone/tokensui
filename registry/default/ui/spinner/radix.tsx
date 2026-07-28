import "./tokens.css";
import { cn } from "@/lib/utils";
import { Loader2Icon } from "lucide-react";
import { spinnerVariants } from "./variants";

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <Loader2Icon
      role="status"
      aria-label="Loading"
      className={cn(spinnerVariants(), className)}
      {...props}
    />
  );
}

export { Spinner };
