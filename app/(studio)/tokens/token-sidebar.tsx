'use client'

import { useMemo } from 'react'
import { XIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { overrideOf, setEffective } from '@/lib/themeroller/store'
import type { RollerState } from '@/lib/themeroller/types'
import { scopeOf, type CatalogIndex, type CatalogToken } from '../themeroller/catalog'
import { TokenField } from '../themeroller/token-field'
import { GroupIcon, TokenTypeIcon, typeMeta } from './type-icon'
import { effective, referencesOf, referrersOf, resolve, shipped } from './token-values'

interface Props {
  token: CatalogToken
  index: CatalogIndex
  roller: RollerState
  onSelect: (cssVar: string) => void
  onClose: () => void
}

/** Details and editing for one token. Writes go to the active theme, like the table cells and the themeroller. */
export function TokenSidebar({ token: t, index, roller, onSelect, onClose }: Props) {
  const meta = typeMeta(t.type)
  const scope = useMemo(() => scopeOf(index, t.cssVar), [index, t.cssVar])
  const references = useMemo(
    () => referencesOf(index, [effective(roller, t, 'light'), effective(roller, t, 'dark')]),
    [index, roller, t],
  )
  const referrers = useMemo(() => referrersOf(index, t.cssVar), [index, t.cssVar])
  const subgroup = t.context ?? t.part

  return (
    <aside
      aria-label={`Token ${t.cssVar}`}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && !(e.target as HTMLElement).matches('input, textarea, select')) onClose()
      }}
      className="flex w-[22rem] shrink-0 flex-col overflow-y-auto border-l border-(--studio-line) bg-(--studio-panel)"
    >
      <header className="sticky top-0 z-10 flex items-start gap-2 border-b border-(--studio-line) bg-(--studio-panel) px-4 py-3">
        <TokenTypeIcon type={t.type} className="mt-0.5" />
        <h2 tabIndex={-1} className="min-w-0 flex-1 break-all font-mono text-sm font-semibold outline-none">
          {t.cssVar}
        </h2>
        <button
          type="button"
          aria-label="Close token details"
          onClick={onClose}
          className="-mr-1 flex size-6 cursor-pointer items-center justify-center rounded-md text-(--studio-muted-fg) hover:bg-(--studio-muted) hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <XIcon className="size-3.5" />
        </button>
      </header>

      <dl className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-3 gap-y-2 px-4 py-3 text-xs">
        <dt className="text-(--studio-muted-fg)">Variable</dt>
        <dd className="break-all font-mono">--{t.cssVar}</dd>
        <dt className="text-(--studio-muted-fg)">Tier</dt>
        <dd className="capitalize">{t.set}</dd>
        <dt className="text-(--studio-muted-fg)">Group</dt>
        <dd className="flex flex-wrap items-center gap-1">
          <GroupIcon />
          {t.subset}
          {subgroup && (
            <>
              <GroupIcon nested className="ml-1" />
              {subgroup}
            </>
          )}
        </dd>
        <dt className="text-(--studio-muted-fg)">Type</dt>
        <dd>
          {meta.label} <span className="text-(--studio-muted-fg)">· {meta.kind}</span>{' '}
          <code className="font-mono text-[11px] text-(--studio-muted-fg)">{t.type}</code>
        </dd>
        {scope.components.length > 1 && (
          <>
            <dt className="text-(--studio-muted-fg)">Scope</dt>
            <dd>
              <span className="text-amber-700 dark:text-amber-400">Global</span> · affects {scope.components.join(', ')}
            </dd>
          </>
        )}
      </dl>

      <Section title="Values">
        {(['light', 'dark'] as const).map((mode) => (
          <div key={mode} className="pb-2">
            <TokenField
              token={t}
              label={mode === 'light' ? 'Light' : 'Dark'}
              override={overrideOf(roller, t.cssVar, mode)}
              fallback={shipped(t, mode)}
              swatch={t.type === 'color' ? resolve(index, roller, effective(roller, t, mode), mode) : undefined}
              onChange={(v) => setEffective(t.cssVar, mode, v)}
            />
            <p className="truncate px-3 font-mono text-[10px] text-(--studio-muted-fg)" title={shipped(t, mode)}>
              default: {shipped(t, mode)}
            </p>
          </div>
        ))}
      </Section>

      <Section title="References" empty="No aliases: a literal value.">
        {references.map((r) => (
          <TokenLink key={r.cssVar} token={r} onSelect={onSelect} />
        ))}
      </Section>

      <Section title="Used by" empty="No other token points here.">
        {referrers.map((r) => (
          <TokenLink key={r.cssVar} token={r} onSelect={onSelect} />
        ))}
      </Section>
    </aside>
  )
}

function Section({ title, empty, children }: { title: string; empty?: string; children: React.ReactNode }) {
  const items = Array.isArray(children) ? children.filter(Boolean) : children ? [children] : []
  return (
    <section className="border-t border-(--studio-line) py-2">
      <h3 className="px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-(--studio-muted-fg)">
        {title}
        {empty !== undefined && <span className="ml-1.5 tabular-nums font-normal">{items.length}</span>}
      </h3>
      {items.length ? <div className="px-1">{children}</div> : <p className="px-4 pb-1 text-xs text-(--studio-muted-fg)">{empty}</p>}
    </section>
  )
}

function TokenLink({ token, onSelect }: { token: CatalogToken; onSelect: (cssVar: string) => void }) {
  return (
    <button
      type="button"
      aria-label={token.cssVar}
      onClick={() => onSelect(token.cssVar)}
      className={cn(
        'flex w-full cursor-pointer items-center gap-2 rounded-md px-3 py-1 text-left font-mono text-xs hover:bg-(--studio-muted) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
      )}
    >
      <TokenTypeIcon type={token.type} />
      <span className="truncate">{token.cssVar}</span>
      <span className="ml-auto shrink-0 font-sans text-[10px] capitalize text-(--studio-muted-fg)">{token.set}</span>
    </button>
  )
}
