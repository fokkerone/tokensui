"use client";

import * as React from "react";
import { useLocalStorage } from "usehooks-ts";

type UiLibrary = "base" | "radix";

interface UiLibraryContextType {
  uiLibrary: UiLibrary;
  setUiLibrary: (library: UiLibrary) => void;
}

const UiLibraryContext = React.createContext<UiLibraryContextType | undefined>(
  undefined,
);

export function UiLibraryProvider({ children }: { children: React.ReactNode }) {
  const [uiLibrary, setUiLibrary] = useLocalStorage<UiLibrary>(
    "ui_library_preference",
    "base",
  );

  const value = React.useMemo(
    () => ({
      uiLibrary,
      setUiLibrary,
    }),
    [uiLibrary, setUiLibrary],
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
