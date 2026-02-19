"use client";

import { CircularProgress } from "@/registry/default/ui/progress/base";
import { Slider, SliderThumb } from "@/registry/default/ui/slider/base";
import { set } from "lodash";
import { useState } from "react";

const CircularDemo = () => {
  const defaultValue = 13;
  const [progress, setProgress] = useState(defaultValue);

  return (
    <div className="mx-auto flex w-full max-w-xs flex-col items-center">
      <CircularProgress
        labelClassName="text-xl font-bold"
        showLabel
        size={120}
        strokeWidth={3}
        value={progress}
      />

      <Slider
        defaultValue={defaultValue}
        max={100}
        step={1}
        onValueChange={(e) => setProgress(Array.isArray(e) ? e[0] : e)}
      >
        <SliderThumb />
      </Slider>
    </div>
  );
};

export default CircularDemo;
