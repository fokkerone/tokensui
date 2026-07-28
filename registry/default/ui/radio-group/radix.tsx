"use client";

import * as React from "react";
import { RadioGroup as RadioGroupPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";
import {
  radioGroupVariants,
  radioItemVariants,
  radioGroupItemIndicatorVariants,
} from "./variants";

function RadioGroup({
  className,
  size,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root> & {
  size?: "sm" | "md" | "lg";
}) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      className={cn(radioGroupVariants({ size }), className)}
      {...props}
    />
  );
}

const RadioGroupItem = ({
  className,
  size,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item> & {
  size?: "sm" | "md" | "lg";
}) => {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(radioItemVariants({ size }), className)}
      {...props}
    >
      <RadioGroupPrimitive.Indicator
        data-slot="radio-group-indicator"
        className={cn(radioGroupItemIndicatorVariants())}
      >
        <span className="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-foreground" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  );
};

export { RadioGroup, RadioGroupItem };
