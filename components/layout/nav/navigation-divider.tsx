"use client";

import { forwardRef } from "react";

export interface NavigationDividerProps {
  className?: string;
}

export const NavigationDivider = forwardRef<
  HTMLDivElement,
  NavigationDividerProps
>(({ className = "" }, ref) => {
  return (
    <div
      ref={ref}
      className={`w-px h-6 mx-8 bg-background/20 ${className}`}
      role="separator"
      aria-orientation="vertical"
    />
  );
});

NavigationDivider.displayName = "NavigationDivider";
