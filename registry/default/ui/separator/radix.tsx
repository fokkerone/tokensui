"use client";

import * as React from "react";
import { cn } from "@/registry/default/lib/utils";
import { Separator as SeparatorPrimitive } from "radix-ui";
import { separatorVariants } from "./variants";
function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}: React.ComponentProps<typeof SeparatorPrimitive.Root>) {
  return (
    <SeparatorPrimitive.Root
      data-slot="separator"
      decorative={decorative}
      orientation={orientation}
      className={cn(separatorVariants({ orientation }), className)}
      {...props}
    />
  );
}

export { Separator };
