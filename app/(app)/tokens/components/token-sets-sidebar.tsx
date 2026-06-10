'use client'

import { useState, useMemo } from 'react'
import { ChevronRight } from 'lucide-react'
import type { TokenEntry, TokenSet } from '../types'

export type SetSelection = {
  set: TokenSet | null
  subset: string | null
}

export const SET_CONFIG: {
  id: TokenSet
  label: string
  dotClass: string
}[] = [
  { id: 'base', label: 'Base', dotClass: 'bg-violet-500' },
  { id: 'semantic', label: 'Semantic', dotClass: 'bg-blue-500' },
  { id: 'component', label: 'Component', dotClass: 'bg-emerald-500' },
  { id: 'theme', label: 'Theme', dotClass: 'bg-amber-500' },
]

function formatSubsetLabel(subset: string): string {
  return subset
    .replace('default-', 'Default ')
    .split('-')
    .map(s => (s[0] ?? '').toUpperCase() + s.slice(1))
    .join(' ')
}

interface TokenSetsSidebarProps {
  tokens: TokenEntry[]
  selection: SetSelection
  onSelect: (sel: SetSelection) => void
}

export function TokenSetsSidebar({ tokens, selection, onSelect }: TokenSetsSidebarProps) {
  const [expanded, setExpanded] = useState<Set<TokenSet>>(
    () => new Set(selection.set ? [selection.set] : []),
  )

  const { setCounts, subsetCounts, subsetsForSet } = useMemo(() => {
    const setCounts = new Map<TokenSet, number>()
    const subsetCounts = new Map<string, number>()
    const subsetsForSet = new Map<TokenSet, string[]>()

    for (const token of tokens) {
      setCounts.set(token.set, (setCounts.get(token.set) ?? 0) + 1)
      const subKey = `${token.set}:${token.subset}`
      subsetCounts.set(subKey, (subsetCounts.get(subKey) ?? 0) + 1)
      if (!subsetsForSet.has(token.set)) subsetsForSet.set(token.set, [])
      const arr = subsetsForSet.get(token.set)!
      if (!arr.includes(token.subset)) arr.push(token.subset)
    }

    return { setCounts, subsetCounts, subsetsForSet }
  }, [tokens])

  function toggleExpand(set: TokenSet, e: React.MouseEvent) {
    e.stopPropagation()
    setExpanded(prev => {
      const next = new Set(prev)
      if (next.has(set)) next.delete(set)
      else next.add(set)
      return next
    })
  }

  function handleSetClick(set: TokenSet) {
    onSelect({ set, subset: null })
    setExpanded(prev => new Set(Array.from(prev).concat(set)))
  }

  function handleSubsetClick(set: TokenSet, subset: string) {
    onSelect({ set, subset })
  }

  const isSetActive = (set: TokenSet) =>
    selection.set === set && selection.subset === null
  const isSubsetActive = (set: TokenSet, subset: string) =>
    selection.set === set && selection.subset === subset

  return (
    <aside className="w-52 shrink-0 border-r border-border overflow-y-auto flex flex-col bg-muted/20">
      {/* Header */}
      <div className="px-3 pt-3 pb-1.5 shrink-0">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/50">
          Sets
        </p>
      </div>

      {/* All Tokens */}
      <div className="px-1.5 pb-1">
        <button
          onClick={() => onSelect({ set: null, subset: null })}
          className={[
            'flex items-center justify-between w-full px-2 py-1.5 rounded-md text-sm text-left transition-colors',
            !selection.set
              ? 'bg-accent text-accent-foreground font-medium'
              : 'text-muted-foreground hover:bg-accent/50 hover:text-foreground',
          ].join(' ')}
        >
          <span>All Tokens</span>
          <span className="text-[11px] text-muted-foreground/50 tabular-nums">
            {tokens.length}
          </span>
        </button>
      </div>

      {/* Separator */}
      <div className="mx-3 mb-1 border-t border-border" />

      {/* Set items */}
      <div className="flex flex-col px-1.5 pb-3 gap-0.5">
        {SET_CONFIG.map(({ id, label, dotClass }) => {
          const count = setCounts.get(id) ?? 0
          if (count === 0) return null
          const isExpanded = expanded.has(id)
          const subsets = subsetsForSet.get(id) ?? []

          return (
            <div key={id}>
              <button
                onClick={() => handleSetClick(id)}
                className={[
                  'flex items-center justify-between w-full px-2 py-1.5 rounded-md text-sm text-left transition-colors',
                  isSetActive(id)
                    ? 'bg-accent text-accent-foreground font-medium'
                    : 'text-muted-foreground hover:bg-accent/50 hover:text-foreground',
                ].join(' ')}
              >
                <span className="flex items-center gap-1.5 flex-1 min-w-0">
                  {/* Expand/collapse chevron */}
                  <span
                    role="button"
                    tabIndex={-1}
                    onClick={e => toggleExpand(id, e)}
                    onKeyDown={e => e.key === 'Enter' && toggleExpand(id, e as unknown as React.MouseEvent)}
                    className="shrink-0 p-0.5 -ml-0.5 rounded hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
                    aria-label={isExpanded ? `Collapse ${label}` : `Expand ${label}`}
                  >
                    <ChevronRight
                      className={[
                        'size-3 transition-transform duration-150',
                        isExpanded ? 'rotate-90' : '',
                      ].join(' ')}
                    />
                  </span>
                  {/* Color dot */}
                  <span className={`shrink-0 inline-block size-1.5 rounded-full ${dotClass}`} />
                  <span className="truncate">{label}</span>
                </span>
                <span className="text-[11px] text-muted-foreground/50 tabular-nums shrink-0 ml-1">
                  {count}
                </span>
              </button>

              {/* Subsets */}
              {isExpanded && subsets.length > 0 && (
                <div className="ml-5 mt-0.5 flex flex-col gap-0.5 border-l border-border pl-1.5">
                  {subsets.map(subset => (
                    <button
                      key={subset}
                      onClick={() => handleSubsetClick(id, subset)}
                      className={[
                        'flex items-center justify-between w-full px-2 py-1 rounded-md text-xs text-left transition-colors',
                        isSubsetActive(id, subset)
                          ? 'bg-accent text-accent-foreground font-medium'
                          : 'text-muted-foreground hover:bg-accent/50 hover:text-foreground',
                      ].join(' ')}
                    >
                      <span className="truncate">{formatSubsetLabel(subset)}</span>
                      <span className="text-[10px] text-muted-foreground/40 tabular-nums shrink-0 ml-1">
                        {subsetCounts.get(`${id}:${subset}`) ?? 0}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </aside>
  )
}
