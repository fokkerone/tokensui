"use client";

import * as React from "react";

type UiLibrary = "base";

interface UiLibraryContextType {
  uiLibrary: UiLibrary;
}

const UiLibraryContext = React.createContext<UiLibraryContextType | undefined>(
  undefined,
);

export function UiLibraryProvider({ children }: { children: React.ReactNode }) {
  const uiLibrary: UiLibrary = "base";

  const value = React.useMemo(
    () => ({
      uiLibrary,
    }),
    [],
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
