"use client";

import * as React from "react";
import { cn } from "@/registry/default/lib/utils";
import { type VariantProps } from "class-variance-authority";
import { labelVariants } from "./variants";

function Label({
  className,
  variant,
  ...props
}: React.ComponentProps<"label"> & VariantProps<typeof labelVariants>) {
  return (
    <label
      data-slot="label"
      className={cn(labelVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Label };
