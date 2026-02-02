"use client";

import { motion } from "framer-motion";
import { forwardRef, type ReactNode } from "react";
import { useNavigation } from "./navigation-context";

export interface NavigationItemProps {
  href: string;
  children: ReactNode;
  index: number;
  hasMegaMenu?: boolean;
  className?: string;
}

export const NavigationItem = forwardRef<HTMLAnchorElement, NavigationItemProps>(
  ({ href, children, index, hasMegaMenu = false, className = "" }, ref) => {
    const {
      hoveredIndex,
      megaMenuOpen,
      setHoveredIndex,
      openMegaMenu,
      closeMegaMenu,
      toggleMegaMenu,
    } = useNavigation();

    const isHovered = hoveredIndex === index;

    const handleMouseEnter = () => {
      setHoveredIndex(index);
      if (hasMegaMenu) {
        openMegaMenu();
      } else {
        closeMegaMenu();
      }
    };

    const handleClick = (e: React.MouseEvent) => {
      if (hasMegaMenu) {
        e.preventDefault();
        toggleMegaMenu();
      }
    };

    return (
      <motion.a
        ref={ref}
        href={href}
        className={`relative px-7 py-3 font-body text-sm font-medium tracking-wide transition-colors ${className}`}
        onMouseEnter={handleMouseEnter}
        onClick={handleClick}
      >
        {isHovered && (
          <motion.span
            layoutId="nav-highlight"
            className={`absolute inset-0 rounded-full ${
              megaMenuOpen
                ? "bg-primary"
                : "bg-background/20 text-shadow-pink-400/80 hover:text-background"
            }`}
            transition={{
              type: "spring",
              stiffness: 120,
              damping: 20,
              mass: 1.2,
            }}
          />
        )}
        <span
          className={`relative z-10 ${
            megaMenuOpen
              ? "dark:text-primary"
              : "text-background/80 hover:text-background"
          } ${
            megaMenuOpen && isHovered
              ? "dark:text-(--mainnav-bg)!"
              : "text-background/80 hover:text-background"
          }`}
        >
          {children}
        </span>
      </motion.a>
    );
  }
);

NavigationItem.displayName = "NavigationItem";
