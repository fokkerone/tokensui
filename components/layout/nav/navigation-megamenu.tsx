"use client";

import { AnimatePresence } from "framer-motion";
import { type ReactNode } from "react";
import { useNavigation } from "./navigation-context";

export interface NavigationMegaMenuProps {
  children: ReactNode;
}

export function NavigationMegaMenu({ children }: NavigationMegaMenuProps) {
  const { megaMenuOpen } = useNavigation();

  return <AnimatePresence>{megaMenuOpen && children}</AnimatePresence>;
}

NavigationMegaMenu.displayName = "NavigationMegaMenu";
