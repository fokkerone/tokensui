"use client";

import { forwardRef, type ReactNode } from "react";
import { NavigationProvider } from "./navigation-context";
import styles from "../header.module.css";

export interface NavigationRootProps {
  children: ReactNode;
  className?: string;
}

export const NavigationRoot = forwardRef<HTMLDivElement, NavigationRootProps>(
  ({ children, className = "" }, ref) => {
    return (
      <NavigationProvider>
        <div ref={ref} className={`${styles.root} ${className}`}>
          {children}
        </div>
      </NavigationProvider>
    );
  }
);

NavigationRoot.displayName = "NavigationRoot";
