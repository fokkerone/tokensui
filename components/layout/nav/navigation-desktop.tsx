"use client";

import { forwardRef, type ReactNode } from "react";
import { useNavigation } from "./navigation-context";

export interface NavigationDesktopProps {
  children: ReactNode;
  className?: string;
}

export const NavigationDesktop = forwardRef<
  HTMLElement,
  NavigationDesktopProps
>(({ children, className = "" }, ref) => {
  const { megaMenuOpen } = useNavigation();

  return (
    <nav
      ref={ref}
      className={`group/mainnav hidden lg:flex items-center rounded-full pl-1 pr-6 py-1 transition-colors duration-300 pointer-events-auto ${
        megaMenuOpen ? "bg-transparent" : "bg-foreground"
      } ${className}`}
    >
      {children}
    </nav>
  );
});

NavigationDesktop.displayName = "NavigationDesktop";
