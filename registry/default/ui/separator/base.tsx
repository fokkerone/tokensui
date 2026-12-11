'use client';

import * as React from 'react';
import { cn } from '@/registry/default/lib/utils';
import { Separator as SeparatorPrimitive } from '@base-ui/react';
import { separatorVariants } from './variants';

function Separator({
  className,
  orientation = 'horizontal',
  ...props
}: React.ComponentProps<typeof SeparatorPrimitive>) {
  return (
    <SeparatorPrimitive
      data-slot="separator"
      orientation={orientation}
      className={cn(separatorVariants({ orientation, size: null }), className)}
      {...props}
    />
  );
}

export { Separator };
