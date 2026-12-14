'use client'

import { createContext, useContext, useMemo } from 'react'
import { LinkIcon } from 'lucide-react'
import type { CatalogIndex } from './catalog'
import { Picker } from './picker'

export const CatalogContext = createContext<CatalogIndex | null>(null)

/** Searchable select that sets a token's value to var(--other-token). */
export function LinkPicker({ cssVar, onLink, compact }: { cssVar: string; onLink: (value: string) => void; compact?: boolean }) {
  const index = useContext(CatalogContext)
  const items = useMemo(() => {
    if (!index) return []
    const self = index.byVar.get(cssVar)
    const seen = new Set<string>()
    return index.all
      .filter((t) => t.cssVar !== cssVar && (!self || t.type === self.type) && t.set !== 'theme')
      .filter((t) => !seen.has(t.cssVar) && seen.add(t.cssVar))
      .map((t) => ({ id: t.cssVar, label: t.cssVar, hint: t.set }))
  }, [index, cssVar])

  if (!items.length) return null
  return (
    <Picker
      triggerLabel="Link to token"
      trigger={
        compact ? (
          <LinkIcon className="size-3" />
        ) : (
          <>
            <LinkIcon className="size-3" /> Link to token
          </>
        )
      }
      triggerClassName={
        compact
          ? 'nodrag size-6 justify-center text-(--studio-muted-fg) hover:bg-(--studio-muted) hover:text-foreground'
          : 'h-8 gap-1.5 rounded border border-(--studio-line) px-2.5 text-xs text-(--studio-muted-fg) hover:bg-(--studio-muted) hover:text-foreground'
      }
      items={items}
      placeholder="Search tokens…"
      onPick={(id) => onLink(`var(--${id})`)}
    />
  )
}
