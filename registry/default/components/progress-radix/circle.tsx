"use client";

import { ProgressCircle } from "@/registry/default/ui/progress/radix";
import { Slider, SliderThumb } from "@/registry/default/ui/slider/radix";
import { useState } from "react";

const CircularDemo = () => {
  const defaultValue = [13];
  const [progress, setProgress] = useState(defaultValue);

  return (
    <div className="mx-auto flex w-full max-w-xs flex-col items-center">
      <ProgressCircle size={120} strokeWidth={3} value={progress[0]} />

      <Slider
        defaultValue={defaultValue}
        max={100}
        step={1}
        onValueChange={(e) => setProgress(e)}
      >
        <SliderThumb />
      </Slider>
    </div>
  );
};

export default CircularDemo;
