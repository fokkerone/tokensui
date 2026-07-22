import "./tokens.css";
import { cn } from "@/lib/utils";
import { aspectRatioVariants } from "./variants";

function AspectRatio({
  ratio,
  className,
  ...props
}: React.ComponentProps<"div"> & { ratio: number }) {
  return (
    <div
      data-slot="aspect-ratio"
      style={
        {
          "--ratio": ratio,
        } as React.CSSProperties
      }
      className={cn(aspectRatioVariants(), className)}
      {...props}
    />
  );
}

export { AspectRatio };
