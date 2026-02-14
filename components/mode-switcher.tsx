"use client";

import * as React from "react";
import { Button } from "@/registry/default/ui/button/base";
import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { META_THEME_COLORS } from "@/config/site";
import { useMetaColor } from "@/hooks/use-meta-color";

export function ModeSwitcher() {
  const { setTheme, resolvedTheme } = useTheme();
  const { setMetaColor } = useMetaColor();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = React.useCallback(() => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
    setMetaColor(
      resolvedTheme === "dark"
        ? META_THEME_COLORS.light
        : META_THEME_COLORS.dark,
    );
  }, [resolvedTheme, setTheme, setMetaColor]);

  // Prevent hydration mismatch - render placeholder initially, show icon after mount
  if (!mounted) {
    return (
      <Button
        variant="ghost"
        className="group/toggle h-8 w-8 px-0 text-foreground"
        disabled
        suppressHydrationWarning
      >
        <div className="h-[1.2rem] w-[1.2rem]" />
        <span className="sr-only">Toggle theme</span>
      </Button>
    );
  }

  return (
    <Button
      variant="ghost"
      className="group/toggle h-8 w-8 px-0 text-foreground"
      onClick={toggleTheme}
    >
      {resolvedTheme === "dark" ? <SunIcon /> : <MoonIcon />}
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
