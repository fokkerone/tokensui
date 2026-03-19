"use client";

import { useTokenStore } from "./hooks/use-token-store";
import { TokensFilterBar } from "./components/tokens-filter-bar";
import { TokensTable } from "./components/tokens-table";
import { TokenEditSheet } from "./components/token-edit-sheet";
import type { TokenEntry } from "./types";

interface TokensManagerProps {
  initialTokens: TokenEntry[];
}

export function TokensManager({ initialTokens }: TokensManagerProps) {
  const {
    filteredTokens,
    filters,
    setFilters,
    editToken,
    sheetOpen,
    setSheetOpen,
    openEdit,
    saveOverride,
    resetOverride,
    overrides,
  } = useTokenStore(initialTokens);

  const modifiedCount = Object.keys(overrides).length;

  async function handleSave(cssVar: string, updates: { value?: string; darkValue?: string }) {
    saveOverride(cssVar, updates);
    // POST to API (fire-and-forget, localStorage is source of truth)
    try {
      await fetch("/api/tokens", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ overrides: { [cssVar]: updates } }),
      });
    } catch {
      // ignore — localStorage already saved
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <TokensFilterBar filters={filters} onChange={setFilters} />
        <div className="flex items-center gap-3 text-xs text-muted-foreground shrink-0">
          <span>
            {filteredTokens.length} von {initialTokens.length} Tokens
          </span>
          {modifiedCount > 0 && (
            <span className="flex items-center gap-1.5">
              <span className="inline-block size-1.5 rounded-full bg-blue-500" />
              {modifiedCount} geändert
            </span>
          )}
        </div>
      </div>

      <TokensTable tokens={filteredTokens} onEdit={openEdit} />

      <TokenEditSheet
        token={editToken}
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        onSave={handleSave}
        onReset={resetOverride}
      />
    </div>
  );
}
