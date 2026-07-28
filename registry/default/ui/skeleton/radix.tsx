import "./tokens.css";
import { cn } from "@/lib/utils";
import { skeletonVariants } from "./variants";

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn(skeletonVariants(), className)}
      {...props}
    />
  );
}

export { Skeleton };
