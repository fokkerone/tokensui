import * as React from "react";
import { cn } from "@/registry/default/lib/utils";
import { Progress as BaseProgress } from "@base-ui/react";
import { ProgressCircle } from "./circular";
import { progressTrackVariants, progressIndicatorVariants } from "./variants";
import type { VariantProps } from "class-variance-authority";
import tokenStyles from "./tokens.module.css";
import local from "./progress.module.css";

function Progress({
  className,
  children,
  variant,
  appearance,
  size,
  indicatorClassName,
  ...props
}: React.ComponentProps<typeof BaseProgress.Root> &
  VariantProps<typeof progressTrackVariants> & { indicatorClassName?: string }) {
  return (
    <BaseProgress.Root data-slot="progress" className="relative" {...props}>
      <BaseProgress.Track
        data-slot="progress-track"
        className={cn(
          progressTrackVariants({ variant, appearance, size }),
          className,
        )}
      >
        <BaseProgress.Indicator
          data-slot="progress-indicator"
          className={cn(progressIndicatorVariants(), indicatorClassName)}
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
        `mt-1.5 flex justify-end text-sm font-medium ${tokenStyles.root} ${local.value}`,
        className,
      )}
      {...props}
    />
  );
}

export { Progress, ProgressValue, ProgressCircle };
