"use client";

import * as React from "react";
import { cn } from "@/registry/default/lib/utils";
import { Progress as ProgressPrimitive } from "radix-ui";
import { ProgressCircle } from "./circular";
import { progressTrackVariants, progressIndicatorVariants } from "./variants";
import type { VariantProps } from "class-variance-authority";

function Progress({
  className,
  indicatorClassName,
  value,
  variant,
  appearance,
  size,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root> &
  VariantProps<typeof progressTrackVariants> & {
    indicatorClassName?: string;
  }) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      className={cn(
        progressTrackVariants({ variant, appearance, size }),
        className,
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className={cn(progressIndicatorVariants(), indicatorClassName)}
        style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
      />
    </ProgressPrimitive.Root>
  );
}

export { Progress, ProgressCircle };
