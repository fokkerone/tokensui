'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { Search } from 'lucide-react'
import type { WikiIndexEntry } from '@/lib/wiki'

interface WikiOverviewProps {
  entries: WikiIndexEntry[]
}

export function WikiOverview({ entries }: WikiOverviewProps) {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return q
      ? entries.filter(e => `${e.title} ${e.slug} ${e.description}`.toLowerCase().includes(q))
      : entries
  }, [entries, query])

  return (
    <div className="space-y-4">
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder={`Search ${entries.length} components…`}
          aria-label="Search components"
          className="h-9 w-full rounded-md border bg-background pl-9 pr-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map(entry => (
          <Link
            key={entry.slug}
            href={`/wiki/${entry.slug}`}
            className="group flex flex-col gap-2 rounded-lg border p-4 transition-colors hover:bg-accent"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-medium group-hover:underline">{entry.title}</span>
              <span className="font-mono text-xs text-muted-foreground">{entry.slug}</span>
            </div>
            {entry.description && (
              <p className="line-clamp-2 text-sm text-muted-foreground">{entry.description}</p>
            )}
            <div className="mt-auto flex flex-wrap gap-x-3 gap-y-1 pt-1 text-xs text-muted-foreground">
              <span>{entry.changes} changes</span>
              <span>{entry.tokens} tokens</span>
              <span>{entry.examples} examples</span>
              {entry.lastChange && <span>updated {entry.lastChange}</span>}
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="py-10 text-center text-sm text-muted-foreground">No components match “{query}”.</p>
      )}
    </div>
  )
}
