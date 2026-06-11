"use client";

import { useEffect, useState } from "react";
import { Slider, SliderThumb } from "@/registry/default/ui/slider/radix";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/registry/default/ui/tooltip/radix";
import { se } from "date-fns/locale";

export default function SliderDemo() {
  const [value, setValue] = useState<number[]>([100, 450]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, []);

  return (
    <div className="w-full md:w-[400px]">
      <Slider
        defaultValue={[100]}
        min={0}
        max={600}
        step={100}
        onValueChange={(val) => {
          setValue(val);
        }}
      >
        <TooltipProvider>
          <Tooltip open={isOpen}>
            <TooltipTrigger asChild>
              <SliderThumb
                onPointerDown={() => setIsOpen(true)}
                onPointerUp={() => setIsOpen(false)}
              />
            </TooltipTrigger>
            <TooltipContent side="top" forceMount>
              {value[0] ?? 0}
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </Slider>
    </div>
  );
}
