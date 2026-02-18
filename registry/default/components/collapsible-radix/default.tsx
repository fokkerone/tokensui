"use client";

import * as React from "react";
import { Button } from "@/registry/default/ui/button/radix";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/registry/default/ui/collapsible/radix";

export default function CollapsibleDemo() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="w-[500px] text-foreground text-sm rounded-lg border border-border p-4">
      Token UI components are built with accessibility in mind. They follow the
      WAI-ARIA design patterns and are keyboard navigable. They are also
      compatible with screen readers.
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CollapsibleContent>
          Tokens are the visual design atoms of the design system —
          specifically, they are named entities that store visual design
          attributes. They can be used as a single source of truth to ensure
          consistent design across different platforms and devices. Tokens can
          represent colors, typography, spacing, shadows, and more.
        </CollapsibleContent>

        <div className="text-end">
          <CollapsibleTrigger asChild>
            <Button variant="link" size="sm">
              {isOpen ? "Show less" : "Show more"}
            </Button>
          </CollapsibleTrigger>
        </div>
      </Collapsible>
    </div>
  );
}
