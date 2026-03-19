"use client";

import { useTokenStore } from "./hooks/use-token-store";
import { TokensFilterBar } from "./components/tokens-filter-bar";
import { TokensTable } from "./components/tokens-table";
import { TokenEditSheet } from "./components/token-edit-sheet";
import type { TokenEntry, TokenOverride } from "./types";

interface TokensManagerProps {
  initialTokens: TokenEntry[];
}

export function TokensManager({ initialTokens }: TokensManagerProps) {
  const {
    tokens,
    filteredTokens,
    filters,
    setFilters,
    editToken,
    sheetOpen,
    setSheetOpen,
    openEdit,
    saveOverride,
    resetOverride,
    deleteToken,
    overrides,
  } = useTokenStore(initialTokens);

  const modifiedCount = Object.values(overrides).filter((o) => !o.deleted).length;
  const deletedCount = Object.values(overrides).filter((o) => o.deleted).length;

  async function handleSave(cssVar: string, updates: TokenOverride) {
    saveOverride(cssVar, updates);
    try {
      await fetch("/api/tokens", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ overrides: { [cssVar]: updates } }),
      });
    } catch {
      // ignore — localStorage is source of truth
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <TokensFilterBar filters={filters} onChange={setFilters} />
        <div className="flex items-center gap-3 text-xs text-muted-foreground shrink-0">
          <span>
            {filteredTokens.length} von {tokens.length} Tokens
          </span>
          {modifiedCount > 0 && (
            <span className="flex items-center gap-1.5">
              <span className="inline-block size-1.5 rounded-full bg-blue-500" />
              {modifiedCount} geändert
            </span>
          )}
          {deletedCount > 0 && (
            <span className="flex items-center gap-1.5">
              <span className="inline-block size-1.5 rounded-full bg-destructive" />
              {deletedCount} gelöscht
            </span>
          )}
        </div>
      </div>

      <TokensTable
        tokens={filteredTokens}
        onEdit={openEdit}
        onDelete={deleteToken}
      />

      <TokenEditSheet
        token={editToken}
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        onSave={handleSave}
        onReset={resetOverride}
        onDelete={deleteToken}
        allTokens={tokens}
      />
    </div>
  );
}
