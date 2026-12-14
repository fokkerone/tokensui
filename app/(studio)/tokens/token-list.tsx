'use client'

import { useMemo, useRef, useState } from 'react'
import { useVirtualizer } from '@tanstack/react-virtual'
import { ArrowDownIcon, ArrowUpIcon, ChevronsUpDownIcon, SearchIcon, XIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { overrideOf, setEffective, useRoller } from '@/lib/themeroller/store'
import { DEFAULT_THEME_ID, type RollerState } from '@/lib/themeroller/types'
import { indexCatalog, type CatalogIndex, type CatalogToken } from '../themeroller/catalog'
import { CatalogContext } from '../themeroller/link-picker'
import { Picker } from '../themeroller/picker'
import { TokenField } from '../themeroller/token-field'
import { Toolbar } from '../themeroller/toolbar'
import { GroupIcon, TokenTypeIcon } from './type-icon'
import { TokenSidebar } from './token-sidebar'
import { effective, modified, resolve, shipped } from './token-values'

type Tier = 'base' | 'semantic' | 'component'
type SortKey = 'name' | 'tier' | 'group' | 'type' | 'light' | 'dark'
type Sort = { key: SortKey; dir: 1 | -1 } | null

const TIERS: { id: Tier | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'base', label: 'Base' },
  { id: 'semantic', label: 'Semantic' },
  { id: 'component', label: 'Component' },
]
const TIER_ORDER: Record<string, number> = { base: 0, semantic: 1, component: 2 }

const COLUMNS: { key: SortKey; label: string }[] = [
  { key: 'name', label: 'Token' },
  { key: 'tier', label: 'Tier' },
  { key: 'group', label: 'Group' },
  { key: 'type', label: 'Type' },
  { key: 'light', label: 'Light' },
  { key: 'dark', label: 'Dark' },
]
const GRID = 'grid grid-cols-[minmax(14rem,1.3fr)_5.5rem_minmax(9rem,0.7fr)_7.5rem_minmax(13rem,1fr)_minmax(13rem,1fr)] gap-3 px-3'
const ROW_H = 40

const groupOf = (t: CatalogToken) => t.subset

export function TokenList({ catalog }: { catalog: CatalogToken[] }) {
  const index = useMemo(() => indexCatalog(catalog), [catalog])
  const rows = useMemo(() => [...index.standard, ...[...index.components.values()].flat()], [index])
  const roller = useRoller()
  const [query, setQuery] = useState('')
  const [tier, setTier] = useState<Tier | 'all'>('all')
  const [type, setType] = useState('')
  const [component, setComponent] = useState('')
  const [onlyModified, setOnlyModified] = useState(false)
  const [sort, setSort] = useState<Sort>(null)
  const [selected, setSelected] = useState<string | null>(null)
  const selectedToken = selected ? index.byVar.get(selected) : undefined

  const types = useMemo(() => [...new Set(rows.map((t) => t.type))].sort(), [rows])
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: rows.length }
    for (const t of rows) c[t.set] = (c[t.set] ?? 0) + 1
    return c
  }, [rows])

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = rows.filter(
      (t) =>
        (tier === 'all' || t.set === tier) &&
        (!type || t.type === type) &&
        (!component || (t.set === 'component' && t.subset === component)) &&
        (!onlyModified || modified(roller, t)) &&
        (!q ||
          t.cssVar.includes(q) ||
          groupOf(t).includes(q) ||
          effective(roller, t, 'light').toLowerCase().includes(q) ||
          effective(roller, t, 'dark').toLowerCase().includes(q)),
    )
    if (!sort) return list
    const key = (t: CatalogToken): string | number => {
      switch (sort.key) {
        case 'name': return t.cssVar
        case 'tier': return TIER_ORDER[t.set] ?? 9
        case 'group': return groupOf(t)
        case 'type': return t.type
        case 'light': return effective(roller, t, 'light')
        case 'dark': return effective(roller, t, 'dark')
      }
    }
    return [...list].sort((a, b) => {
      const ka = key(a)
      const kb = key(b)
      const c = typeof ka === 'number' && typeof kb === 'number' ? ka - kb : String(ka).localeCompare(String(kb), undefined, { numeric: true })
      return c * sort.dir
    })
  }, [rows, query, tier, type, component, onlyModified, sort, roller])

  const modifiedCount = useMemo(() => rows.filter((t) => modified(roller, t)).length, [rows, roller])
  const filtered = query || tier !== 'all' || type || component || onlyModified

  const scroller = useRef<HTMLDivElement>(null)
  const virtual = useVirtualizer({ count: visible.length, getScrollElement: () => scroller.current, estimateSize: () => ROW_H, overscan: 12 })

  const toggleSort = (key: SortKey) =>
    setSort((s) => (s?.key !== key ? { key, dir: 1 } : s.dir === 1 ? { key, dir: -1 } : null))

  const readOnly = roller.activeThemeId === DEFAULT_THEME_ID
  const themeName = roller.themes[roller.activeThemeId]?.name

  return (
    <CatalogContext.Provider value={index}>
      <Toolbar index={index} />
      <div className="absolute inset-0 flex min-h-0 flex-col">
        <div role="search" className="flex shrink-0 flex-wrap items-center gap-2 border-b border-(--studio-line) bg-(--studio-panel) px-3 py-2">
          <label className="relative flex h-8 w-64 items-center">
            <SearchIcon aria-hidden className="pointer-events-none absolute left-2.5 size-3.5 text-(--studio-muted-fg)" />
            <input
              type="search"
              aria-label="Filter by name or value"
              placeholder="Filter by name or value…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-8 w-full rounded-md border border-(--studio-line) bg-(--studio-field) pl-8 pr-2 text-xs outline-none placeholder:text-(--studio-muted-fg) focus-visible:ring-2 focus-visible:ring-ring"
            />
          </label>

          <div role="radiogroup" aria-label="Tier" className="flex items-center gap-0.5 rounded-lg bg-(--studio-muted) p-0.5">
            {TIERS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={tier === id}
                onClick={() => {
                  setTier(id)
                  if (id !== 'component' && id !== 'all') setComponent('')
                }}
                className={cn(
                  'flex h-7 cursor-pointer items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  tier === id ? 'bg-(--studio-field) text-foreground shadow-sm' : 'text-(--studio-muted-fg) hover:text-foreground',
                )}
              >
                {label}
                <span className="tabular-nums text-[10px] text-(--studio-muted-fg)">{counts[id] ?? 0}</span>
              </button>
            ))}
          </div>

          <select
            aria-label="Type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="h-8 cursor-pointer rounded-md border border-(--studio-line) bg-(--studio-field) px-2 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="">All types</option>
            {types.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          <div className="flex items-center">
            <Picker
              triggerLabel="Filter by component"
              trigger={<span className={cn('max-w-36 truncate', !component && 'text-(--studio-muted-fg)')}>{component || 'All components'}</span>}
              triggerClassName="h-8 border border-(--studio-line) bg-(--studio-field) px-2.5 text-xs"
              items={index.componentNames.map((n) => ({ id: n, label: n, hint: String(index.components.get(n)?.length ?? 0) }))}
              onPick={(id) => {
                setComponent(id)
                if (tier !== 'all') setTier('component')
              }}
              placeholder="Find component…"
            />
            {component && (
              <button
                type="button"
                aria-label="Clear component filter"
                onClick={() => setComponent('')}
                className="ml-0.5 flex size-7 cursor-pointer items-center justify-center rounded-md text-(--studio-muted-fg) hover:bg-(--studio-muted) hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <XIcon className="size-3.5" />
              </button>
            )}
          </div>

          <label className="flex h-8 cursor-pointer items-center gap-1.5 px-1 text-xs text-(--studio-muted-fg) hover:text-foreground">
            <input type="checkbox" checked={onlyModified} onChange={(e) => setOnlyModified(e.target.checked)} className="size-3.5 cursor-pointer accent-primary" />
            Modified
            <span className="tabular-nums text-[10px]">{modifiedCount}</span>
          </label>

          {filtered && (
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setTier('all')
                setType('')
                setComponent('')
                setOnlyModified(false)
              }}
              className="h-8 cursor-pointer rounded-md px-2 text-xs text-(--studio-muted-fg) hover:bg-(--studio-muted) hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Clear filters
            </button>
          )}

          <p aria-live="polite" className="ml-auto text-[11px] tabular-nums text-(--studio-muted-fg)">
            {visible.length} of {rows.length}
            {readOnly ? ' · editing forks the read-only default theme' : ` · edits go to “${themeName}”`}
          </p>
        </div>

        <div className="flex min-h-0 flex-1">
        <div role="table" aria-label="Design tokens" aria-rowcount={visible.length + 1} className="flex min-h-0 min-w-0 flex-1 flex-col">
          <div role="rowgroup" className="shrink-0 border-b border-(--studio-line) bg-(--studio-muted)">
            <div role="row" aria-rowindex={1} className={cn(GRID, 'h-9 items-center')}>
              {COLUMNS.map(({ key, label }) => {
                const active = sort?.key === key
                const Icon = !active ? ChevronsUpDownIcon : sort.dir === 1 ? ArrowUpIcon : ArrowDownIcon
                return (
                  <div key={key} role="columnheader" aria-sort={active ? (sort.dir === 1 ? 'ascending' : 'descending') : 'none'}>
                    <button
                      type="button"
                      onClick={() => toggleSort(key)}
                      className={cn(
                        '-mx-1.5 flex h-7 cursor-pointer items-center gap-1 rounded px-1.5 text-[11px] font-semibold uppercase tracking-wide transition-colors hover:bg-(--studio-field) hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                        active ? 'text-foreground' : 'text-(--studio-muted-fg)',
                      )}
                    >
                      {label}
                      <Icon aria-hidden className={cn('size-3', !active && 'opacity-50')} />
                    </button>
                  </div>
                )
              })}
            </div>
          </div>

          <div ref={scroller} role="rowgroup" className="min-h-0 flex-1 overflow-auto">
            {visible.length === 0 ? (
              <p className="py-24 text-center text-sm text-(--studio-muted-fg)">No tokens match these filters.</p>
            ) : (
              <div className="relative" style={{ height: virtual.getTotalSize() }}>
                {virtual.getVirtualItems().map((v) => {
                  const t = visible[v.index]
                  return (
                    <div
                      key={t.cssVar}
                      role="row"
                      aria-rowindex={v.index + 2}
                      aria-selected={t.cssVar === selected}
                      className={cn(
                        GRID,
                        'absolute inset-x-0 items-center border-b border-(--studio-line)/60 hover:bg-(--studio-muted)/50',
                        t.cssVar === selected && 'bg-(--studio-muted)',
                      )}
                      style={{ height: ROW_H, transform: `translateY(${v.start}px)` }}
                    >
                      <Row t={t} index={index} roller={roller} onOpen={setSelected} />
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
        {selectedToken && (
          <TokenSidebar
            key={selectedToken.cssVar}
            token={selectedToken}
            index={index}
            roller={roller}
            onSelect={setSelected}
            onClose={() => setSelected(null)}
          />
        )}
        </div>
      </div>
    </CatalogContext.Provider>
  )
}

const TIER_DOT: Record<string, string> = { base: 'bg-violet-500', semantic: 'bg-sky-500', component: 'bg-emerald-500' }

function Row({ t, index, roller, onOpen }: { t: CatalogToken; index: CatalogIndex; roller: RollerState; onOpen: (cssVar: string) => void }) {
  const isMod = modified(roller, t)
  return (
    <>
      <div role="cell" className="flex min-w-0 items-center gap-1.5 font-mono text-xs" title={`--${t.cssVar}`}>
        {isMod && <span aria-label="modified" className="size-1.5 shrink-0 rounded-full bg-primary" />}
        <button
          type="button"
          aria-label={`Edit ${t.cssVar}`}
          onClick={() => onOpen(t.cssVar)}
          className={cn('-mx-1 cursor-pointer truncate rounded px-1 text-left hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring', !isMod && 'text-foreground/85')}
        >
          {t.cssVar}
        </button>
      </div>
      <div role="cell" className="flex items-center gap-1.5 text-xs capitalize text-(--studio-muted-fg)">
        <span aria-hidden className={cn('size-1.5 rounded-full', TIER_DOT[t.set])} />
        {t.set}
      </div>
      <div role="cell" className="flex min-w-0 items-center gap-1 text-xs text-(--studio-muted-fg)">
        <GroupIcon />
        <span className="truncate">{t.subset}</span>
        {(t.context ?? t.part) && (
          <>
            <GroupIcon nested className="ml-1 opacity-70" />
            <span className="truncate opacity-70">{t.context ?? t.part}</span>
          </>
        )}
      </div>
      <div role="cell" className="flex min-w-0 items-center gap-1.5 font-mono text-[11px] text-(--studio-muted-fg)">
        <TokenTypeIcon type={t.type} />
        <span className="truncate">{t.type}</span>
      </div>
      {(['light', 'dark'] as const).map((mode) => (
        <div key={mode} role="cell" className="min-w-0">
          <TokenField
            bare
            token={t}
            label={`${t.cssVar} (${mode})`}
            override={overrideOf(roller, t.cssVar, mode)}
            fallback={shipped(t, mode)}
            swatch={t.type === 'color' ? resolve(index, roller, effective(roller, t, mode), mode) : undefined}
            onChange={(v) => setEffective(t.cssVar, mode, v)}
          />
        </div>
      ))}
    </>
  )
}
