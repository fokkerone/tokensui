"use client";

import * as React from "react";
import { cn } from "@/registry/default/lib/utils";
import { type VariantProps } from "class-variance-authority";
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar";
import {
  AvatarRootVariants,
  AvatarFallbackVariants,
  AvatarImageVariants,
  AvatarBadgeVariants,
} from "./variants";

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
        "aspect-square h-full w-full object-cover rounded-(--c-avatar-radius-circle)",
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

interface AvatarBadgeProps
  extends
    React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof AvatarBadgeVariants> {}
function AvatarBadge({
  className,
  position,
  size,
  shape,
  ...props
}: AvatarBadgeProps) {
  return (
    <span
      data-slot="avatar-badge"
      className={cn(
        AvatarBadgeVariants({ position, size, shape, className }),
        className,
      )}
      {...props}
    />
  );
}

function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        "cn-avatar-group *:data-[slot=avatar]:ring-background group/avatar-group flex -space-x-2 *:data-[slot=avatar]:ring-2",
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
        "cn-avatar-group-count ring-background relative flex shrink-0 items-center justify-center ring-2",
        "",
        className,
      )}
      {...props}
    />
  );
}

const AvatarStatus = ({
  variant,
  className,
}: {
  variant: "online" | "offline" | "busy";
  className?: string;
}) => {
  const bgColor =
    variant === "online"
      ? "bg-green-500"
      : variant === "offline"
        ? "bg-gray-400"
        : variant === "busy"
          ? "bg-red-500"
          : "bg-gray-400";
  return (
    <span className={`rounded-full ring-background ${bgColor} ${className}`} />
  );
};

export {
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarBadge,
  AvatarStatus,
};
