"use client";

import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { forwardRef } from "react";
import { useNavigation } from "./navigation-context";

export interface NavigationTriggerProps {
  className?: string;
  openIcon?: React.ReactNode;
  closeIcon?: React.ReactNode;
}

export const NavigationTrigger = forwardRef<
  HTMLButtonElement,
  NavigationTriggerProps
>(
  (
    {
      className = "",
      openIcon = <Menu className="w-5 h-5" />,
      closeIcon = <X className="w-5 h-5" />,
    },
    ref
  ) => {
    const { mobileMenuOpen, toggleMobileMenu } = useNavigation();

    return (
      <motion.button
        ref={ref}
        className={`p-2 text-background/70 hover:text-background transition-colors ${className}`}
        onClick={toggleMobileMenu}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        aria-expanded={mobileMenuOpen}
      >
        {mobileMenuOpen ? closeIcon : openIcon}
      </motion.button>
    );
  }
);

NavigationTrigger.displayName = "NavigationTrigger";
