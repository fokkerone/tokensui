'use client'

import { useState, useMemo } from 'react'
import { useTokenStore } from './hooks/use-token-store'
import { TokensFilterBar } from './components/tokens-filter-bar'
import { TokensTable } from './components/tokens-table'
import { TokenDetailPanel } from './components/token-detail-panel'
import { TokenDiagram } from './components/token-diagram'
import { TokenSetsSidebar, SET_CONFIG, type SetSelection } from './components/token-sets-sidebar'
import {
  Sheet,
  SheetContent,
  SheetTitle,
} from '@/registry/default/ui/sheet/base'
import type { TokenEntry, TokenOverride, TokenSet } from './types'
import type { TokenGraph } from '@/lib/token-graph'

// ─── Tier deduplication ───────────────────────────────────────────────────────

const TIER_PRIORITY: Record<TokenSet, number> = {
  base: 1,
  semantic: 2,
  component: 3,
  theme: 4,
}

function deduplicateByHighestTier(tokens: TokenEntry[]): TokenEntry[] {
  const best = new Map<string, TokenEntry>()
  for (const t of tokens) {
    const existing = best.get(t.cssVar)
    if (!existing || (TIER_PRIORITY[t.set] ?? 0) > (TIER_PRIORITY[existing.set] ?? 0)) {
      best.set(t.cssVar, t)
    }
  }
  return Array.from(best.values())
}

interface TokensManagerProps {
  initialTokens: TokenEntry[]
  tokenGraph: TokenGraph
}

export function TokensManager({ initialTokens, tokenGraph }: TokensManagerProps) {
  const [view, setView] = useState<'table' | 'diagram'>('table')
  const [selection, setSelection] = useState<SetSelection>({ set: null, subset: null })

  const {
    tokens,
    filteredTokens,
    filters,
    setFilters,
    editToken,
    sheetOpen,
    setSheetOpen,
    openEdit,
    closeEdit,
    saveOverride,
    resetOverride,
    deleteToken,
    overrides,
  } = useTokenStore(initialTokens)

  const displayTokens = useMemo(() => {
    if (!selection.set) return deduplicateByHighestTier(filteredTokens)
    if (!selection.subset) return filteredTokens.filter(t => t.set === selection.set)
    return filteredTokens.filter(
      t => t.set === selection.set && t.subset === selection.subset,
    )
  }, [filteredTokens, selection])

  const modifiedCount = Object.values(overrides).filter(o => !o.deleted).length
  const deletedCount = Object.values(overrides).filter(o => o.deleted).length

  async function handleSave(cssVar: string, updates: TokenOverride) {
    saveOverride(cssVar, updates)
    closeEdit()
    try {
      await fetch('/api/tokens', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ overrides: { [cssVar]: updates } }),
      })
    } catch {
      // ignore — localStorage is source of truth
    }
  }

  const currentLabel = useMemo(() => {
    if (!selection.set) return null
    const setLabel = SET_CONFIG.find(s => s.id === selection.set)?.label ?? selection.set
    if (!selection.subset) return setLabel
    const subLabel = selection.subset
      .replace('default-', 'Default ')
      .split('-')
      .map(s => (s[0] ?? '').toUpperCase() + s.slice(1))
      .join(' ')
    return `${setLabel} / ${subLabel}`
  }, [selection])

  return (
    <div className="flex flex-1 min-h-0 rounded-xl border border-border overflow-hidden">
      {/* Sets sidebar */}
      <TokenSetsSidebar
        tokens={tokens}
        selection={selection}
        onSelect={setSelection}
      />

      {/* Main content */}
      <div className="flex flex-col flex-1 min-h-0 overflow-hidden">
        {/* Toolbar */}
        <div className="flex items-center gap-3 px-3 py-2 border-b border-border bg-muted/20 shrink-0 flex-wrap">
          {/* View toggle */}
          <div className="flex items-center rounded-lg border border-border bg-muted/40 p-0.5 gap-0.5">
            <button
              onClick={() => setView('table')}
              className={[
                'rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
                view === 'table'
                  ? 'bg-background shadow-sm text-foreground'
                  : 'text-muted-foreground hover:text-foreground',
              ].join(' ')}
            >
              Table
            </button>
            <button
              onClick={() => setView('diagram')}
              className={[
                'rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
                view === 'diagram'
                  ? 'bg-background shadow-sm text-foreground'
                  : 'text-muted-foreground hover:text-foreground',
              ].join(' ')}
            >
              Diagram
            </button>
          </div>

          {currentLabel && (
            <span className="text-xs text-muted-foreground font-mono hidden sm:inline">
              {currentLabel}
            </span>
          )}

          <div className="flex-1" />

          {view === 'table' && (
            <TokensFilterBar filters={filters} onChange={setFilters} />
          )}

          <div className="flex items-center gap-3 text-xs text-muted-foreground shrink-0">
            <span className="tabular-nums">
              {displayTokens.length}
              {displayTokens.length !== tokens.length && (
                <span className="text-muted-foreground/50"> / {tokens.length}</span>
              )}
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

        {/* Content */}
        {view === 'table' ? (
          <>
            <TokensTable
              flat
              tokens={displayTokens}
              onEdit={openEdit}
              onDelete={deleteToken}
              selectedCssVar={editToken?.cssVar}
              className="flex-1 min-h-0"
            />

            {/* Detail panel as Sheet overlay */}
            <Sheet
              open={sheetOpen}
              onOpenChange={(open) => { if (!open) closeEdit() }}
            >
              <SheetContent
                side="right"
                className="p-0 sm:max-w-[440px] w-full overflow-hidden flex flex-col"
                showCloseButton={false}
                aria-describedby={undefined}
              >
                <SheetTitle className="sr-only">
                  {editToken?.cssVar ?? 'Token details'}
                </SheetTitle>
                <TokenDetailPanel
                  token={editToken}
                  onClose={closeEdit}
                  onSave={handleSave}
                  onReset={resetOverride}
                  onDelete={deleteToken}
                  allTokens={tokens}
                />
              </SheetContent>
            </Sheet>
          </>
        ) : (
          <div className="flex-1 min-h-0">
            <TokenDiagram
              nodes={tokenGraph.nodes}
              edges={tokenGraph.edges}
              tokenTypes={tokenGraph.tokenTypes}
            />
          </div>
        )}
      </div>
    </div>
  )
}
