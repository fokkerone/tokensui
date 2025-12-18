'use client';

import * as React from 'react';
import { cn } from '@/registry/default/lib/utils';
import { Tabs, TabsList, TabsTrigger } from '@/registry/default/ui/base-tabs';
import { useUiLibrary } from '@/providers/ui-library-provider';

interface UiLibraryToggleProps {
  className?: string;
}

export function UiLibraryToggle({ className }: UiLibraryToggleProps) {
  const { uiLibrary, setUiLibrary } = useUiLibrary();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className={cn('flex items-center gap-2', className)}>
        <span className="text-sm font-medium text-muted-foreground">UI Library:</span>
        <Tabs value="base" onValueChange={(value: string) => setUiLibrary(value as 'base' | 'radix')}>
          <TabsList variant="line" size="sm">
            <TabsTrigger value="base">
              Base UI
              <span className="ml-1.5 text-xs text-muted-foreground">(Default)</span>
            </TabsTrigger>
            <TabsTrigger value="radix">Radix UI</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
    );
  }

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <span className="text-sm font-medium text-muted-foreground">UI Library:</span>
      <Tabs value={uiLibrary} onValueChange={(value: string) => setUiLibrary(value as 'base' | 'radix')}>
        <TabsList variant="line" size="sm">
          <TabsTrigger value="base">
            Base UI
            <span className="ml-1.5 text-xs text-muted-foreground">(Default)</span>
          </TabsTrigger>
          <TabsTrigger value="radix">Radix UI</TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  );
}
