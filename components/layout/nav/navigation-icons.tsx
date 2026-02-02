"use client";

import { motion } from "framer-motion";
import { forwardRef, type ReactNode } from "react";
import { useNavigation } from "./navigation-context";

export interface NavigationIconsProps {
  children: ReactNode;
  className?: string;
}

export const NavigationIcons = forwardRef<HTMLDivElement, NavigationIconsProps>(
  ({ children, className = "" }, ref) => {
    return (
      <div ref={ref} className={`flex items-center ${className}`}>
        {children}
      </div>
    );
  }
);

NavigationIcons.displayName = "NavigationIcons";

export interface NavigationIconButtonProps {
  children: ReactNode;
  onClick?: () => void;
  ariaLabel: string;
  className?: string;
}

export const NavigationIconButton = forwardRef<
  HTMLButtonElement,
  NavigationIconButtonProps
>(({ children, onClick, ariaLabel, className = "" }, ref) => {
  const { megaMenuOpen } = useNavigation();

  return (
    <motion.button
      ref={ref}
      className={`p-2.5 transition-colors ${
        megaMenuOpen
          ? "text-primary hover:text-primary/70"
          : "text-background/70 hover:text-background"
      } ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {children}
    </motion.button>
  );
});

NavigationIconButton.displayName = "NavigationIconButton";

export interface NavigationCartIconProps {
  children: ReactNode;
  count?: number;
  onClick?: () => void;
  ariaLabel?: string;
  className?: string;
}

export const NavigationCartIcon = forwardRef<
  HTMLButtonElement,
  NavigationCartIconProps
>(
  (
    { children, count = 0, onClick, ariaLabel = "Shopping cart", className = "" },
    ref
  ) => {
    return (
      <motion.button
        ref={ref}
        className={`p-2.5 relative transition-colors text-background/70 hover:text-background ${className}`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onClick}
        aria-label={ariaLabel}
      >
        {children}
        {count > 0 && (
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 text-[10px] font-medium rounded-full flex items-center justify-center bg-background text-foreground">
            {count}
          </span>
        )}
      </motion.button>
    );
  }
);

NavigationCartIcon.displayName = "NavigationCartIcon";
