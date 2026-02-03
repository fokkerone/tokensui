"use client";

import { useCallback } from "react";
import { useTheme } from "next-themes";
import {
  ThemeToggleButton,
  useThemeTransition,
} from "@/components/layout/theme-toggle";

interface ThemeToggleIslandProps {
  className?: string;
}

/**
 * Client Island for theme toggle functionality
 * Handles theme switching with view transitions
 */
export function ThemeToggleIsland({ className }: ThemeToggleIslandProps) {
  const { setTheme, theme } = useTheme();
  const { startTransition } = useThemeTransition();

  const handleThemeToggle = useCallback(() => {
    const newMode = theme === "dark" ? "light" : "dark";
    startTransition(() => {
      setTheme(newMode);
    });
  }, [theme, setTheme, startTransition]);

  return (
    <ThemeToggleButton
      theme={theme as "light" | "dark"}
      onClick={handleThemeToggle}
      variant="polygon"
      start="center"
      className={className}
    />
  );
}
