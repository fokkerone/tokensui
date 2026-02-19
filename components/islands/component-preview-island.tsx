"use client";

import * as React from "react";
import { ComponentPreview } from "@/components/component-preview";
import type { ExamplePreviewProps } from "@/config/types";

interface ComponentPreviewIslandProps extends ExamplePreviewProps {
  path: string;
  code: string;
  highlightedCode: string;
  iframe?: boolean;
  previewHeight?: number;
}

/**
 * Client Island for interactive component previews
 * Wraps the existing ComponentPreview component for use in Server MDX
 */
export function ComponentPreviewIsland({
  path,
  code,
  highlightedCode,
  ...props
}: ComponentPreviewIslandProps) {
  return (
    <ComponentPreview
      {...props}
      path={path}
      code={code}
      highlightedCode={highlightedCode}
    />
  );
}
