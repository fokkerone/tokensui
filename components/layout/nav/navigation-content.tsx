"use client";

import { forwardRef, type ReactNode } from "react";

export interface NavigationContentProps {
  children: ReactNode;
  className?: string;
}

export const NavigationContent = forwardRef<
  HTMLDivElement,
  NavigationContentProps
>(({ children, className = "" }, ref) => {
  return (
    <div
      ref={ref}
      className={`flex items-center justify-between h-24 ${className}`}
    >
      {children}
    </div>
  );
});

NavigationContent.displayName = "NavigationContent";
