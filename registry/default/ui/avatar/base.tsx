"use client";

import * as React from "react";
import { cn } from "@/registry/default/lib/utils";
import { type VariantProps } from "class-variance-authority";
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar";
import { Float, type FloatPlacement } from "@/registry/default/ui/float/base";
import {
  AvatarRootVariants,
  AvatarFallbackVariants,
  AvatarImageVariants,
  AvatarBadgeVariants,
  AvatarStatusVariants,
} from "./variants";
import tokenStyles from "./tokens.module.css";
import local from "./avatar.module.css";

interface AvatarProps
  extends AvatarPrimitive.Root.Props, VariantProps<typeof AvatarRootVariants> {
  size?: "sm" | "lg" | "xs" | "md" | "xl";
}

interface AvatarImageProps
  extends
    AvatarPrimitive.Image.Props,
    VariantProps<typeof AvatarImageVariants> {
  src: string;
  alt: string;
}

function Avatar({ className, size, ...props }: AvatarProps) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size}
      className={cn(AvatarRootVariants({ size }), className)}
      {...props}
    />
  );
}

function AvatarImage({ className, ...props }: AvatarImageProps) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn(
        `aspect-square h-full w-full object-cover ${local.image}`,
        className,
      )}
      {...props}
    />
  );
}

interface AvatarFallbackProps
  extends
    AvatarPrimitive.Fallback.Props,
    VariantProps<typeof AvatarFallbackVariants> {}

function AvatarFallback({ className, size, ...props }: AvatarFallbackProps) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(AvatarFallbackVariants({ size }), className)}
      {...props}
    />
  );
}

/** @deprecated names of the old `position` prop → Float placements */
const LEGACY_POSITION = {
  bottomRight: "bottom-end",
  bottomLeft: "bottom-start",
  topRight: "top-end",
  topLeft: "top-start",
} as const satisfies Record<string, FloatPlacement>;

interface AvatarBadgeProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof AvatarBadgeVariants> {
  /** Corner or edge of the avatar the badge is centred on. Default `bottom-end`. */
  placement?: FloatPlacement;
  /** @deprecated use `placement` */
  position?: keyof typeof LEGACY_POSITION;
}

/** A Float on the avatar: count, status dot or icon on a corner. */
function AvatarBadge({
  className,
  placement,
  position,
  size,
  shape,
  ...props
}: AvatarBadgeProps) {
  return (
    <Float
      data-slot="avatar-badge"
      placement={placement ?? (position ? LEGACY_POSITION[position] : "bottom-end")}
      className={cn(AvatarBadgeVariants({ size, shape }), className)}
      {...props}
    />
  );
}

function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        `cn-avatar-group group/avatar-group flex -space-x-2 ${tokenStyles.root} ${local.group}`,
        className,
      )}
      {...props}
    />
  );
}

function AvatarGroupCount({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group-count"
      className={cn(
        `cn-avatar-group-count relative flex shrink-0 items-center justify-center ${tokenStyles.root} ${local.groupCount}`,
        "",
        className,
      )}
      {...props}
    />
  );
}

function AvatarStatus({
  variant,
  size,
  className,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof AvatarStatusVariants>) {
  return (
    <span
      data-slot="avatar-status"
      className={cn(AvatarStatusVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export {
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarBadge,
  AvatarStatus,
};
