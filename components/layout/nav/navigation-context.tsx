"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useScrollDirection } from "@/hooks/use-scroll-direction";

export interface NavigationContextValue {
  hoveredIndex: number | null;
  megaMenuOpen: boolean;
  mobileMenuOpen: boolean;
  isVisible: boolean;
  isAtTop: boolean;

  setHoveredIndex: (index: number | null) => void;
  openMegaMenu: () => void;
  closeMegaMenu: () => void;
  toggleMegaMenu: () => void;
  toggleMobileMenu: () => void;
  closeMobileMenu: () => void;
}

const NavigationContext = createContext<NavigationContextValue | null>(null);

export interface NavigationProviderProps {
  children: ReactNode;
}

export function NavigationProvider({ children }: NavigationProviderProps) {
  const { isVisible: scrollVisible, isAtTop } = useScrollDirection();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const openMegaMenu = useCallback(() => setMegaMenuOpen(true), []);
  const closeMegaMenu = useCallback(() => setMegaMenuOpen(false), []);
  const toggleMegaMenu = useCallback(() => setMegaMenuOpen((prev) => !prev), []);
  const toggleMobileMenu = useCallback(
    () => setMobileMenuOpen((prev) => !prev),
    []
  );
  const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);

  const isVisible = megaMenuOpen || scrollVisible;

  // Lock body scroll when megamenu is open
  useEffect(() => {
    if (megaMenuOpen) {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = 'hidden';
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    } else {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    }

    return () => {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    };
  }, [megaMenuOpen]);

  const value = useMemo<NavigationContextValue>(
    () => ({
      hoveredIndex,
      megaMenuOpen,
      mobileMenuOpen,
      isVisible,
      isAtTop,
      setHoveredIndex,
      openMegaMenu,
      closeMegaMenu,
      toggleMegaMenu,
      toggleMobileMenu,
      closeMobileMenu,
    }),
    [
      hoveredIndex,
      megaMenuOpen,
      mobileMenuOpen,
      isVisible,
      isAtTop,
      openMegaMenu,
      closeMegaMenu,
      toggleMegaMenu,
      toggleMobileMenu,
      closeMobileMenu,
    ]
  );

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error("useNavigation must be used within a NavigationProvider");
  }
  return context;
}
