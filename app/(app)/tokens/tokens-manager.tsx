"use client";

import { useState } from "react";
import { useTokenStore } from "./hooks/use-token-store";
import { TokensFilterBar } from "./components/tokens-filter-bar";
import { TokensTable } from "./components/tokens-table";
import { TokenEditSheet } from "./components/token-edit-sheet";
import { TokenDiagram } from "./components/token-diagram";
import type { TokenEntry, TokenOverride } from "./types";
import type { TokenGraph } from "@/lib/token-graph";

interface TokensManagerProps {
  initialTokens: TokenEntry[];
  tokenGraph: TokenGraph;
}

export function TokensManager({ initialTokens, tokenGraph }: TokensManagerProps) {
  const [view, setView] = useState<"table" | "diagram">("table");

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
    <div className="flex flex-col flex-1 min-h-0 gap-3">
      {/* View toggle */}
      <div className="flex items-center justify-between gap-4 flex-wrap shrink-0">
        <div className="flex items-center rounded-lg border border-border bg-muted/40 p-0.5 gap-0.5">
          <button
            onClick={() => setView("table")}
            className={[
              "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
              view === "table"
                ? "bg-background shadow-sm text-foreground"
                : "text-muted-foreground hover:text-foreground",
            ].join(" ")}
          >
            Table
          </button>
          <button
            onClick={() => setView("diagram")}
            className={[
              "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
              view === "diagram"
                ? "bg-background shadow-sm text-foreground"
                : "text-muted-foreground hover:text-foreground",
            ].join(" ")}
          >
            Diagram
          </button>
        </div>

        {view === "table" && (
          <div className="flex items-center gap-4 flex-wrap flex-1 justify-between">
            <TokensFilterBar filters={filters} onChange={setFilters} />
            <div className="flex items-center gap-3 text-xs text-muted-foreground shrink-0">
              <span>
                {filteredTokens.length} von {tokens.length} Tokens
              </span>
              {modifiedCount > 0 && (
                <span className="flex items-center gap-1.5">
                  <span className="inline-block size-1.5 rounded-full bg-blue-500" />
                  {modifiedCount} modified
                </span>
              )}
              {deletedCount > 0 && (
                <span className="flex items-center gap-1.5">
                  <span className="inline-block size-1.5 rounded-full bg-destructive" />
                  {deletedCount} deleted
                </span>
              )}
            </div>
          </div>
        )}

        {view === "diagram" && (
          <p className="text-xs text-muted-foreground">
            {tokenGraph.nodes.length} tokens · {tokenGraph.edges.length} connections
          </p>
        )}
      </div>

      {view === "table" ? (
        <>
          <TokensTable
            tokens={filteredTokens}
            onEdit={openEdit}
            onDelete={deleteToken}
            className="flex-1 min-h-0"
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
        </>
      ) : (
        <div className="flex-1 min-h-0">
          <TokenDiagram nodes={tokenGraph.nodes} edges={tokenGraph.edges} tokenTypes={tokenGraph.tokenTypes} />
        </div>
      )}
    </div>
  );
}
