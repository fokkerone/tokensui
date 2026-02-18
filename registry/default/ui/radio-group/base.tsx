"use client";

import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import { VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Circle } from "lucide-react";
import { radioGroupVariants, radioItemVariants } from "./variants";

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
  size,
  ...props
}: RadioPrimitive.Root.Props & { size?: "sm" | "md" | "lg" }) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={cn(radioItemVariants({ size }), className)}
      {...props}
    >
      <RadioPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="flex items-center justify-center"
      >
        <Circle className="fill-current text-current" />
      </RadioPrimitive.Indicator>
    </RadioPrimitive.Root>
  );
}

export { RadioGroup, RadioGroupItem };
