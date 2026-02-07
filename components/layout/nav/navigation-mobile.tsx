"use client";

import { AnimatePresence, motion } from "framer-motion";
import { forwardRef, type ReactNode } from "react";
import { useNavigation } from "./navigation-context";

export interface NavigationMobileProps {
  children: ReactNode;
  className?: string;
}

export const NavigationMobile = forwardRef<
  HTMLDivElement,
  NavigationMobileProps
>(({ children, className = "" }, ref) => {
  return (
    <div
      ref={ref}
      className={`flex lg:hidden items-center gap-2 bg-foreground rounded-full px-2 py-1 pointer-events-auto ${className}`}
    >
      {children}
    </div>
  );
});

NavigationMobile.displayName = "NavigationMobile";

export interface NavigationMobileIconProps {
  children: ReactNode;
  onClick?: () => void;
  ariaLabel: string;
  badge?: number;
  className?: string;
}

export const NavigationMobileIcon = forwardRef<
  HTMLButtonElement,
  NavigationMobileIconProps
>(({ children, onClick, ariaLabel, badge, className = "" }, ref) => {
  return (
    <motion.button
      ref={ref}
      className={`p-2 text-background/70 hover:text-background transition-colors ${
        badge !== undefined ? "relative" : ""
      } ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {children}
      {badge !== undefined && badge > 0 && (
        <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-background text-foreground text-[10px] font-medium rounded-full flex items-center justify-center">
          {badge}
        </span>
      )}
    </motion.button>
  );
});

NavigationMobileIcon.displayName = "NavigationMobileIcon";

export interface NavigationMobileDrawerProps {
  children: ReactNode;
  className?: string;
}

export const NavigationMobileDrawer = forwardRef<
  HTMLDivElement,
  NavigationMobileDrawerProps
>(({ children, className = "" }, ref) => {
  const { mobileMenuOpen, closeMobileMenu } = useNavigation();

  return (
    <AnimatePresence>
      {mobileMenuOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-foreground/20 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeMobileMenu}
          />
          <motion.div
            ref={ref}
            className={`fixed top-0 right-0 w-full max-w-sm h-full bg-background shadow-mega z-50 lg:hidden ${className}`}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
          >
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
});

NavigationMobileDrawer.displayName = "NavigationMobileDrawer";

export interface NavigationMobileItemProps {
  href: string;
  children: ReactNode;
  index?: number;
  className?: string;
}

export const NavigationMobileItem = forwardRef<
  HTMLAnchorElement,
  NavigationMobileItemProps
>(({ href, children, index = 0, className = "" }, ref) => {
  return (
    <motion.a
      ref={ref}
      href={href}
      className={`block py-4 font-display text-3xl text-foreground border-b border-border/30 ${className}`}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      {children}
    </motion.a>
  );
});

NavigationMobileItem.displayName = "NavigationMobileItem";
