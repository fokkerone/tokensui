"use client";

import { motion } from "framer-motion";
import { forwardRef, type ReactNode } from "react";
import { useNavigation } from "./navigation-context";

export interface NavigationBrandProps {
  href?: string;
  children: ReactNode;
  className?: string;
}

export const NavigationBrand = forwardRef<
  HTMLAnchorElement,
  NavigationBrandProps
>(({ href = "/", children, className = "" }, ref) => {
  const { megaMenuOpen } = useNavigation();

  return (
    <motion.a
      ref={ref}
      href={href}
      className={`relative z-10 pointer-events-auto ${className}`}
      whileHover={{ scale: 1.25 }}
      transition={{ duration: 0.5 }}
    >
      <span
        className={
          megaMenuOpen
            ? "fill-primary"
            : "text-background/80 hover:text-background"
        }
      >
        {children}
      </span>
    </motion.a>
  );
});

NavigationBrand.displayName = "NavigationBrand";
