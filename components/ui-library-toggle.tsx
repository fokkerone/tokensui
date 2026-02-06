"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/registry/default/lib/utils";
import { Tabs, TabsList, TabsTrigger } from "@/registry/default/ui/tabs/radix";

interface UiLibraryToggleProps {
  className?: string;
  componentSlug?: string;
}

export function UiLibraryToggle({
  className,
  componentSlug,
}: UiLibraryToggleProps) {
  const pathname = usePathname();

  // Extract component name and current library from URL
  // URL patterns:
  //   /docs/{component} -> Base UI (default)
  //   /docs/{component}/radix -> Radix UI
  const pathParts = pathname.split("/").filter(Boolean);
  const isDocsPage = pathParts[0] === "docs";

  // Determine current library from URL
  const lastPart = pathParts[pathParts.length - 1];
  const isRadixActive = lastPart === "radix";

  // Get component slug from URL or prop
  // For /docs/checkbox -> component is 'checkbox'
  // For /docs/checkbox/radix -> component is 'checkbox'
  let component = componentSlug;
  if (!component && pathParts.length >= 2) {
    component = isRadixActive
      ? pathParts[pathParts.length - 2]
      : pathParts[pathParts.length - 1];
  }

  // Don't render if we can't determine the component
  if (!component || !isDocsPage) {
    return null;
  }

  const baseHref = `/docs/${component}`;
  const radixHref = `/docs/${component}/radix`;

  // Determine active value for tabs
  const activeValue = isRadixActive ? "radix" : "base";

  return (
    <div className={cn("w-full", className)}>
      <Tabs value={activeValue}>
        <TabsList variant="line" size="sm" className="w-full justify-start">
          <TabsTrigger value="base" asChild>
            <Link href={baseHref} prefetch>
              Base UI
            </Link>
          </TabsTrigger>
          <TabsTrigger value="radix" asChild>
            <Link href={radixHref} prefetch>
              Radix UI
            </Link>
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  );
}
