"use client";

import * as React from "react";
import { ComponentSource } from "@/components/component-source";
import type { ExampleCodesProps } from "@/config/types";

interface ComponentSourceIslandProps extends ExampleCodesProps {
  name: string;
  code: string;
  highlightedCode: string;
}

/**
 * Client Island for interactive component source display
 * Wraps the existing ComponentSource component for use in Server MDX
 */
export function ComponentSourceIsland({
  name,
  code,
  highlightedCode,
  ...props
}: ComponentSourceIslandProps) {
  return (
    <ComponentSource
      {...props}
      name={name}
      code={code}
      highlightedCode={highlightedCode}
    />
  );
}
