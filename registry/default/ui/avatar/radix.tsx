'use client';

import * as React from 'react';
import { cn } from '@/registry/default/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import { Avatar as AvatarPrimitive } from 'radix-ui';
import {
  AvatarBadgeVariants,
  AvatarFallbackVariants,
  AvatarImageVariants,
  AvatarRootVariants,
  AvatarStatusVariants,
} from './variants';

export interface AvatarRootProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof AvatarRootVariants> {
  asChild?: boolean;
  dotClassName?: string;
  disabled?: boolean;
}

export interface AvatarBadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof AvatarBadgeVariants> {}

export interface AvatarStatusProps
  extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof AvatarStatusVariants> {}

export interface AvatarImageProps
  extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof AvatarImageVariants> {
  src: string;
  alt: string;
}

export interface AvatarFallbackProps
  extends React.ComponentProps<typeof AvatarPrimitive.Fallback>, VariantProps<typeof AvatarFallbackVariants> {}

function Avatar({ className, size = 'lg', ...props }: AvatarRootProps) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size}
      className={cn(AvatarRootVariants({ size }), className)}
      {...props}
    />
  );
}

function AvatarImage({ className, shape, ...props }: AvatarImageProps) {
  return (
    <div className={cn(AvatarImageVariants({ shape }), className)}>
      <AvatarPrimitive.Image
        data-slot="avatar-image"
        className={cn('aspect-square h-full w-full object-cover', className)}
        {...props}
      />
    </div>
  );
}

function AvatarFallback({ className, ...props }: AvatarFallbackProps) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        'flex h-full w-full items-center justify-center rounded-full border border-border bg-accent text-accent-foreground text-xs',
        className,
      )}
      {...props}
    />
  );
}

function AvatarBadge({ className, position, size, shape, ...props }: AvatarBadgeProps) {
  return (
    <span
      data-slot="avatar-badge"
      className={cn(AvatarBadgeVariants({ position, size, shape }), className)}
      {...props}
    />
  );
}

function AvatarGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        'cn-avatar-group *:data-[slot=avatar]:ring-background group/avatar-group flex -space-x-2 *:data-[slot=avatar]:ring-2',
        className,
      )}
      {...props}
    />
  );
}

function AvatarGroupCount({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="avatar-group-count"
      className={cn(
        'cn-avatar-group-count ring-background relative flex shrink-0 items-center justify-center ring-2',
        '',
        className,
      )}
      {...props}
    />
  );
}

const AvatarStatus = ({ size, variant, className }: AvatarStatusProps) => {
  return <span className={cn(AvatarStatusVariants({ size, variant }), className)} />;
};

export { Avatar, AvatarImage, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarBadge, AvatarStatus };
