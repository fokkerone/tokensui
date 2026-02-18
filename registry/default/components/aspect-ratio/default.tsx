"use client";

import { AspectRatio } from "@/registry/default/ui/aspect-ratio/radix";
import Image from "next/image";

const AspectRatioDemo = () => {
  return (
    <div className="w-full max-w-[22rem]">
      <AspectRatio
        ratio={4 / 3}
        className="bg-primary dark:brightness-80 rounded-lg"
      >
        <Image
          src="/media/ui/empty-image.svg"
          alt="Photo"
          fill
          className="rounded-lg object-cover"
        />
      </AspectRatio>
    </div>
  );
};

export default AspectRatioDemo;
