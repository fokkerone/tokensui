"use client";

import { ReactNode } from "react";
import { cn } from "@/registry/default/lib/utils";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/registry/default/ui/popover/radix";
import { PopoverContentProps } from "@radix-ui/react-popover";
import { CircleAlert } from "lucide-react";

interface PopoverInfoIslandProps {
  children: ReactNode;
  width?: string;
  props?: PopoverContentProps;
}

/**
 * Client Island for interactive popover information tooltip
 */
export function PopoverInfoIsland({
  children,
  width,
  props = { side: "top" },
}: PopoverInfoIslandProps) {
  return (
    <Popover>
      <PopoverTrigger className="inline-flex" asChild>
        <CircleAlert className="size-3.5 text-muted-foreground/80 ms-px -mt-0.5" />
      </PopoverTrigger>
      <PopoverContent
        className={cn(
          "text-wrap max-w-56 text-accent-foreground text-sm",
          width,
        )}
        {...props}
      >
        {children}
      </PopoverContent>
    </Popover>
  );
}
