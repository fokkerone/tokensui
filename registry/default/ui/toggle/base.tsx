"use client";

import * as React from "react";
import { cn } from "@/registry/default/lib/utils";
import { Toggle as TogglePrimitive } from "@base-ui/react";
import { type VariantProps } from "class-variance-authority";
import { toggleVariants } from "./variants";

interface ToggleProps
  extends
    React.ComponentProps<typeof TogglePrimitive>,
    VariantProps<typeof toggleVariants> {}

function Toggle({ className, variant, size, ...props }: ToggleProps) {
  return (
    <TogglePrimitive
      data-slot="toggle"
      className={toggleVariants({ variant, size, className })}
      {...props}
    />
  );
}

export { Toggle, toggleVariants };
