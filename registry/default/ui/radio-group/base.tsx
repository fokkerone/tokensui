"use client";

import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import { VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Circle } from "lucide-react";
import {
  radioGroupVariants,
  radioItemVariants,
  radioGroupItemIndicatorVariants,
} from "./variants";
import tokenStyles from "./tokens.module.css";
import local from "./radio-group.module.css";

interface RadioGroupProps
  extends
    React.ComponentProps<typeof RadioGroupPrimitive>,
    VariantProps<typeof radioGroupVariants> {
  size?: "sm" | "md" | "lg";
}
function RadioGroup({ className, variant, size, ...props }: RadioGroupProps) {
  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      className={cn(radioGroupVariants({ variant, size }), className)}
      {...props}
    />
  );
}

function RadioGroupItem({
  className,
  classNameIndicator,
  size,
  ...props
}: RadioPrimitive.Root.Props & {
  size?: "sm" | "md" | "lg";
  classNameIndicator?: string;
}) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={cn(radioItemVariants({ size }), className)}
      {...props}
    >
      <RadioPrimitive.Indicator
        data-slot="radio-group-indicator"
        className={cn(radioGroupItemIndicatorVariants(), classNameIndicator)}
      >
        <span className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ${tokenStyles.root} ${local.itemSpan}`} />
      </RadioPrimitive.Indicator>
    </RadioPrimitive.Root>
  );
}

export { RadioGroup, RadioGroupItem };
