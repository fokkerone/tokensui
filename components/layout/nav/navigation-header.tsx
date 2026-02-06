"use client";

import { motion } from "framer-motion";
import { forwardRef, type ReactNode } from "react";
import { useNavigation } from "./navigation-context";

export interface NavigationHeaderProps {
  children: ReactNode;
  className?: string;
}

export const NavigationHeader = forwardRef<HTMLElement, NavigationHeaderProps>(
  ({ children, className = "" }, ref) => {
    const { isVisible } = useNavigation();

    return (
      <motion.header
        ref={ref}
        className={`fixed top-0 left-0 right-0 z-200 pointer-events-none ${className}`}
        initial={{ y: 0 }}
        animate={{ y: isVisible ? 0 : -100 }}
        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      >
        {children}
      </motion.header>
    );
  },
);

NavigationHeader.displayName = "NavigationHeader";
