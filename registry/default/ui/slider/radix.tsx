"use client";

import * as React from "react";
import { cn } from "@/registry/default/lib/utils";
import { Slider as SliderPrimitive } from "radix-ui";
import {
  sliderRootClasses,
  sliderThumbClasses,
  sliderTrackClasses,
} from "./variants";

function Slider({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SliderPrimitive.Root>) {
  return (
    <SliderPrimitive.Root
      data-slot="slider"
      className={cn(sliderRootClasses, className)}
      {...props}
    >
      <SliderPrimitive.Track className={cn(sliderTrackClasses)}>
        <SliderPrimitive.Range className="absolute h-full bg-primary" />
      </SliderPrimitive.Track>
      {children}
    </SliderPrimitive.Root>
  );
}

function SliderThumb({
  className,
  ...props
}: React.ComponentProps<typeof SliderPrimitive.Thumb>) {
  return (
    <SliderPrimitive.Thumb
      data-slot="slider-thumb"
      className={cn(sliderThumbClasses, className)}
      {...props}
    />
  );
}

export { Slider, SliderThumb };
