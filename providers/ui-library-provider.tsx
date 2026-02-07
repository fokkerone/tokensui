"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

type UiLibrary = "base" | "radix";

interface UiLibraryContextType {
  uiLibrary: UiLibrary;
}

const UiLibraryContext = React.createContext<UiLibraryContextType | undefined>(
  undefined,
);

export function UiLibraryProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Derive UI library from URL
  // /docs/{component}/radix -> radix
  // /docs/{component} -> base (default)
  const uiLibrary: UiLibrary = React.useMemo(() => {
    const pathParts = pathname.split("/").filter(Boolean);
    const lastPart = pathParts[pathParts.length - 1];
    return lastPart === "radix" ? "radix" : "base";
  }, [pathname]);

  const value = React.useMemo(
    () => ({
      uiLibrary,
    }),
    [uiLibrary],
  );

  return (
    <UiLibraryContext.Provider value={value}>
      {children}
    </UiLibraryContext.Provider>
  );
}

export function useUiLibrary() {
  const context = React.useContext(UiLibraryContext);

  if (context === undefined) {
    throw new Error("useUiLibrary must be used within a UiLibraryProvider");
  }

  return context;
}
