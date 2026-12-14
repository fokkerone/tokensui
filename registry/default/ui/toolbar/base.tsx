'use client';

import * as React from 'react';
import { ButtonProps, buttonVariants } from '@/registry/default/ui/button/base';
import { Toolbar as BaseToolbar } from '@base-ui/react';
import { cn } from '@/lib/utils';
import tokenStyles from './tokens.module.css';
import local from './toolbar.module.css';

function Toolbar({ className, ...props }: React.ComponentProps<typeof BaseToolbar.Root>) {
  return (
    <BaseToolbar.Root
      className={cn(`flex items-center gap-2.5 rounded-md p-1 shadow-xs outline ${tokenStyles.root} ${local.root}`, className)}
      {...props}
    />
  );
}

function ToolbarButton({
  className,
  variant,
  size,
  ...props
}: React.ComponentProps<typeof BaseToolbar.Button> & ButtonProps) {
  return (
    <BaseToolbar.Button
      className={cn(buttonVariants({ variant: variant ?? 'ghost', size: size ?? 'md' }), 'shrink-0', className)}
      {...props}
    />
  );
}

function ToolbarSeparator({ className, ...props }: React.ComponentProps<typeof BaseToolbar.Separator>) {
  return <BaseToolbar.Separator className={cn(`h-6 w-px shrink-0 ${tokenStyles.root} ${local.separator}`, className)} {...props} />;
}

function ToolbarInput({ ...props }: React.ComponentProps<typeof BaseToolbar.Input>) {
  return <BaseToolbar.Input {...props} />;
}

function ToolbarGroup({ className, ...props }: React.ComponentProps<typeof BaseToolbar.Group>) {
  return <BaseToolbar.Group className={cn('flex items-center gap-1', className)} {...props} />;
}

function ToolbarLink({ className, ...props }: React.ComponentProps<typeof BaseToolbar.Link>) {
  return (
    <BaseToolbar.Link
      className={cn(
        `inline-flex h-9 shrink-0 items-center gap-2 rounded-md px-4 text-sm no-underline transition-colors focus-visible:outline-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 ${tokenStyles.root} ${local.link}`,
        className,
      )}
      {...props}
    />
  );
}

export { Toolbar, ToolbarButton, ToolbarSeparator, ToolbarInput, ToolbarGroup, ToolbarLink };
