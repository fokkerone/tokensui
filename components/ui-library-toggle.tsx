"use client";

import * as React from "react";
import { cn } from "@/registry/default/lib/utils";
import { Tabs, TabsList, TabsTrigger } from "@/registry/default/ui/tabs/radix";
import { useUiLibrary } from "@/providers/ui-library-provider";

interface UiLibraryToggleProps {
  className?: string;
}

export function UiLibraryToggle({ className }: UiLibraryToggleProps) {
  const { uiLibrary, setUiLibrary } = useUiLibrary();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const handleValueChange = React.useCallback(
    (value: string | number | null) => {
      if (value === "base" || value === "radix") {
        setUiLibrary(value);
      }
    },
    [setUiLibrary],
  );

  // Determine which value to use - SSR uses 'base' as default
  const currentValue = mounted ? uiLibrary : "base";

  return (
    <div className={cn("w-full", className)}>
      <Tabs value={currentValue} onValueChange={handleValueChange}>
        <TabsList variant="line" size="sm" className="w-full justify-start">
          <TabsTrigger value="base">Base UI</TabsTrigger>
          <TabsTrigger value="radix">Radix UI</TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  );
}
