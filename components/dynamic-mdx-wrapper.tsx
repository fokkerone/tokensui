'use client';

import * as React from 'react';
import { ComponentCode, ComponentExamples } from '@/config/types';
import { useUiLibrary } from '@/providers/ui-library-provider';
import { Mdx } from '@/components/mdx-components';

interface DynamicMdxWrapperProps {
  code: string;
  baseExamples?: ComponentExamples;
  radixExamples?: ComponentExamples;
  baseCode?: ComponentCode;
  radixCode?: ComponentCode;
  componentName?: string;
}

// Transform example keys to be library-agnostic
// e.g., "button-base/default" -> "button/default"
function normalizeExampleKeys(examples: ComponentExamples | undefined, prefix: string): ComponentExamples {
  if (!examples) return {};

  const normalized: ComponentExamples = {};
  Object.entries(examples).forEach(([key, value]) => {
    // Remove -radix suffix if present
    const normalizedKey = key.replace(`${prefix}-radix/`, `${prefix}/`);
    normalized[normalizedKey] = value;
  });

  return normalized;
}

// Transform code keys to be library-agnostic
function normalizeCodeKeys(code: ComponentCode | undefined, prefix: string): ComponentCode {
  if (!code) return {};

  const normalized: ComponentCode = {};
  Object.entries(code).forEach(([key, value]) => {
    // Remove -radix suffix if present
    const renamedKey = key.replace(`${prefix}-radix`, prefix);
    normalized[renamedKey] = value;
    normalized[`${prefix}/${renamedKey}`] = value;
  });

  return normalized;
}

export function DynamicMdxWrapper({
  code,
  baseExamples,
  radixExamples,
  baseCode,
  radixCode,
  componentName = '',
}: DynamicMdxWrapperProps) {
  const { uiLibrary } = useUiLibrary();

  // Get the base component name (without "-radix" suffix)
  const baseName = componentName.endsWith('-radix') ? componentName.replace(/-radix$/, '') : componentName;

  // Normalize keys so MDX can use generic paths like "button/default"
  const normalizedBaseExamples = React.useMemo(
    () => normalizeExampleKeys(baseExamples, baseName),
    [baseExamples, baseName],
  );

  const normalizedRadixExamples = React.useMemo(
    () => normalizeExampleKeys(radixExamples, baseName),
    [radixExamples, baseName],
  );

  const normalizedBaseCode = React.useMemo(() => normalizeCodeKeys(baseCode, baseName), [baseCode, baseName]);

  const normalizedRadixCode = React.useMemo(() => normalizeCodeKeys(radixCode, baseName), [radixCode, baseName]);

  const examples = uiLibrary === 'base' ? normalizedBaseExamples : normalizedRadixExamples;
  const componentCode = uiLibrary === 'base' ? normalizedBaseCode : normalizedRadixCode;

  return <Mdx code={code} componentExamples={examples} componentCode={componentCode} />;
}
