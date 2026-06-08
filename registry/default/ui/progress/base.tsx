import "./tokens.css"
import * as React from "react";
import { cn } from "@/registry/default/lib/utils";
import { Progress as BaseProgress } from "@base-ui/react";
import { CircularProgress } from "./circular";
function Progress({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseProgress.Root>) {
  return (
    <BaseProgress.Root data-slot="progress" className="relative" {...props}>
      <BaseProgress.Track
        data-slot="progress-track"
        className={cn(
          "bg-secondary block h-(--progress-height-md) w-full overflow-hidden rounded-(--progress-radius)",
          className,
        )}
      >
        <BaseProgress.Indicator
          data-slot="progress-indicator"
          className="bg-primary block h-full w-full transition-all"
        />
      </BaseProgress.Track>
      {children}
    </BaseProgress.Root>
  );
}

function ProgressValue({
  className,
  ...props
}: React.ComponentProps<typeof BaseProgress.Value>) {
  return (
    <BaseProgress.Value
      data-slot="progress-value"
      className={cn(
        "text-foreground mt-1.5 flex justify-end text-sm font-medium",
        className,
      )}
      {...props}
    />
  );
}

export { Progress, ProgressValue, CircularProgress };
