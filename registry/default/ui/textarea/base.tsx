"use client";

import * as React from "react";
import { cn } from "@/registry/default/lib/utils";
import { type VariantProps } from "class-variance-authority";

import { textareaVariants } from "./variants";

function Textarea({
  className,
  variant,
  ...props
}: React.ComponentProps<"textarea"> & VariantProps<typeof textareaVariants>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(textareaVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Textarea, textareaVariants };
