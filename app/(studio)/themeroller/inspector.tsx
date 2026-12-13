'use client'

import { useMemo, useState } from 'react'
import { ChevronRightIcon, PlusIcon, SearchIcon, Trash2Icon } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  addThemeComponent,
  removeThemeComponent,
  removeThemeToken,
  resetStandard,
  overrideOf,
  setEffective,
  setThemeComp,
  setThemeVar,
  selectComponent,
  useRoller,
} from '@/lib/themeroller/store'
import { family, type CatalogIndex, type CatalogToken } from './catalog'
import { Picker } from './picker'
import { partForSlot, setPart, usePart, useSelection } from './part-store'
import { SelectionPath } from './select-tool'
import { TokenField } from './token-field'

type Tab = 'standard' | 'theme' | 'component'
type Mode = 'light' | 'dark'

const TABS: { id: Tab; label: string; hint: string }[] = [
  { id: 'standard', label: 'Standard', hint: 'Base & semantic tokens, all themes' },
  { id: 'theme', label: 'Theme', hint: 'Overrides of the custom theme' },
  { id: 'component', label: 'Component', hint: 'Default tokens of one component' },
]

const fallbackFor = (t: CatalogToken, mode: Mode) => (mode === 'dark' ? (t.darkValue ?? t.value) : t.value)

function Section({
  title,
  count,
  defaultOpen = false,
  actions,
  children,
}: {
  title: string
  count?: number
  defaultOpen?: boolean
  actions?: React.ReactNode
  children: React.ReactNode
}) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <section className="border-b border-(--studio-line)">
      <div className="flex items-center">
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="flex h-8 flex-1 cursor-pointer items-center gap-1.5 px-3 text-left text-[11px] font-semibold uppercase tracking-wide text-(--studio-muted-fg) hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
        >
          <ChevronRightIcon className={cn('size-3 transition-transform', open && 'rotate-90')} />
          {title}
          {count !== undefined && <span className="font-normal normal-case tracking-normal opacity-70">{count}</span>}
        </button>
        {actions && <div className="pr-2">{actions}</div>}
      </div>
      {open && <div className="pb-2">{children}</div>}
    </section>
  )
}

function SearchBox({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="relative px-3 py-2">
      <SearchIcon className="absolute left-5 top-1/2 size-3.5 -translate-y-1/2 text-(--studio-muted-fg)" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Filter tokens…"
        aria-label="Filter tokens"
        className="h-8 w-full rounded-md border border-(--studio-line) bg-(--studio-field) pl-7 pr-2 text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
    </div>
  )
}

// ─── Standard ────────────────────────────────────────────────────────────────

function StandardTab({ index, mode }: { index: CatalogIndex; mode: Mode }) {
  const roller = useRoller()
  const { standard } = roller
  const [q, setQ] = useState('')
  const groups = useMemo(() => {
    const needle = q.trim().toLowerCase()
    const map = new Map<string, CatalogToken[]>()
    for (const t of index.standard) {
      if (needle && !t.cssVar.toLowerCase().includes(needle)) continue
      const key = `${t.set}/${t.subset}`
      map.set(key, [...(map.get(key) ?? []), t])
    }
    return [...map.entries()]
  }, [index, q])

  return (
    <>
      <SearchBox value={q} onChange={setQ} />
      {groups.map(([key, tokens]) => (
        <Section key={key} title={key} count={tokens.length} defaultOpen={!!q || key === 'semantic/colors'}>
          {tokens.map((t) => (
            <TokenField
              key={t.cssVar}
              token={t}
              override={overrideOf(roller, t.cssVar, mode)}
              fallback={fallbackFor(t, mode)}
              onChange={(v) => setEffective(t.cssVar, mode, v)}
            />
          ))}
        </Section>
      ))}
    </>
  )
}

// ─── Theme ───────────────────────────────────────────────────────────────────

function ThemeTab({ index, mode }: { index: CatalogIndex; mode: Mode }) {
  const { themes, activeThemeId } = useRoller()
  const theme = themes[activeThemeId]
  const [q, setQ] = useState('')
  if (!theme) return null

  const modeKey = mode
  const semanticPicks = index.standard
    .filter((t) => t.set === 'semantic' && !theme.vars[t.cssVar])
    .map((t) => ({ id: t.cssVar, label: t.cssVar, hint: t.subset }))
  const compPicks = index.componentNames
    .filter((n) => !theme.comps[n])
    .map((n) => ({ id: n, label: n, hint: `${index.components.get(n)?.length ?? 0} tokens` }))
  const needle = q.trim().toLowerCase()

  return (
    <>
      <SearchBox value={q} onChange={setQ} />

      <Section
        title="Theme tokens"
        count={Object.keys(theme.vars).length}
        defaultOpen
        actions={
          <Picker
            triggerLabel="Add semantic token to theme"
            trigger={<PlusIcon className="size-3.5" />}
            triggerClassName="size-6 justify-center text-(--studio-muted-fg) hover:bg-(--studio-muted) hover:text-foreground"
            items={semanticPicks}
            placeholder="Add semantic token…"
            align="right"
            onPick={(id) => setThemeVar(id, 'light', index.byVar.get(id)?.value ?? '')}
          />
        }
      >
        {Object.keys(theme.vars).length === 0 && (
          <p className="px-3 py-2 text-xs text-(--studio-muted-fg)">
            No semantic overrides yet. Use + to add tokens like <code>primary</code> or <code>radius</code>.
          </p>
        )}
        {Object.entries(theme.vars)
          .filter(([k]) => !needle || k.includes(needle))
          .map(([cssVar, v]) => {
            const t = index.byVar.get(cssVar)
            if (!t) return null
            return (
              <TokenField
                key={cssVar}
                token={t}
                override={v[modeKey]}
                fallback={fallbackFor(t, mode)}
                onChange={(val) => setThemeVar(cssVar, mode, val)}
                onRemove={() => {
                  setThemeVar(cssVar, 'light', undefined)
                  setThemeVar(cssVar, 'dark', undefined)
                }}
              />
            )
          })}
      </Section>

      <div className="flex items-center justify-between px-3 pb-1 pt-3">
        <h3 className="text-[11px] font-semibold uppercase tracking-wide text-(--studio-muted-fg)">
          Component overrides
        </h3>
        <Picker
          triggerLabel="Add component to theme"
          trigger={
            <>
              <PlusIcon className="size-3.5" />
              Component
            </>
          }
          triggerClassName="h-6 px-2 text-[11px] text-(--studio-muted-fg) hover:bg-(--studio-muted) hover:text-foreground"
          items={compPicks}
          placeholder="Add component…"
          align="right"
          onPick={(n) => addThemeComponent(n)}
        />
      </div>

      {Object.keys(theme.comps).length === 0 && (
        <p className="px-3 py-2 text-xs text-(--studio-muted-fg)">
          Add a component to override its tokens for this theme only (<code>comp.&lt;name&gt;.&lt;token&gt;</code>).
        </p>
      )}

      {Object.entries(theme.comps).map(([name, tokens]) => {
        const all = index.components.get(name) ?? []
        const available = all
          .filter((t) => !tokens[t.cssVar])
          .map((t) => ({ id: t.cssVar, label: t.cssVar, hint: family(t) }))
        return (
          <Section
            key={name}
            title={name}
            count={Object.keys(tokens).length}
            defaultOpen
            actions={
              <div className="flex items-center">
                <Picker
                  triggerLabel={`Add ${name} token`}
                  trigger={<PlusIcon className="size-3.5" />}
                  triggerClassName="size-6 justify-center text-(--studio-muted-fg) hover:bg-(--studio-muted) hover:text-foreground"
                  items={available}
                  placeholder={`Add ${name} token…`}
                  align="right"
                  onPick={(id) => setThemeComp(name, id, 'light', index.byVar.get(id)?.value ?? '')}
                />
                <button
                  type="button"
                  aria-label={`Remove ${name} from theme`}
                  title="Remove component from theme"
                  onClick={() => removeThemeComponent(name)}
                  className="flex size-6 cursor-pointer items-center justify-center rounded text-(--studio-muted-fg) hover:bg-destructive/10 hover:text-destructive focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Trash2Icon className="size-3.5" />
                </button>
              </div>
            }
          >
            {Object.keys(tokens).length === 0 && (
              <p className="px-3 py-1 text-xs text-(--studio-muted-fg)">Pick tokens with +.</p>
            )}
            {Object.entries(tokens)
              .filter(([k]) => !needle || k.includes(needle))
              .map(([cssVar, v]) => {
                const t = index.byVar.get(cssVar)
                if (!t) return null
                return (
                  <TokenField
                    key={cssVar}
                    token={t}
                    label={cssVar.replace(`${name}-`, '')}
                    override={v[modeKey]}
                    fallback={fallbackFor(t, mode)}
                    onChange={(val) => setThemeComp(name, cssVar, mode, val)}
                    onRemove={() => removeThemeToken(name, cssVar)}
                  />
                )
              })}
          </Section>
        )
      })}
    </>
  )
}

// ─── Component ───────────────────────────────────────────────────────────────

const VAR_REF = /var\(--([\w-]+)/g

/** Semantic tokens a component's tokens reach (directly or via other semantic tokens) */
function usedSemantic(index: CatalogIndex, tokens: CatalogToken[]): CatalogToken[] {
  const seen = new Set<string>()
  const queue = [...tokens]
  while (queue.length) {
    const t = queue.pop()!
    for (const v of [t.value, t.darkValue]) {
      for (const m of String(v ?? '').matchAll(VAR_REF)) {
        const ref = index.byVar.get(m[1])
        if (!ref || seen.has(ref.cssVar) || ref.set === 'component') continue
        seen.add(ref.cssVar)
        queue.push(ref)
      }
    }
  }
  return index.standard.filter((t) => seen.has(t.cssVar) && t.set === 'semantic')
}

function ComponentTab({ index, mode, focused }: { index: CatalogIndex; mode: Mode; focused?: string }) {
  const roller = useRoller()
  const { standard, workspace } = roller
  const [q, setQ] = useState('')
  const name = focused ?? workspace.selected ?? workspace.solo
  const tokens = name ? (index.components.get(name) ?? []) : []
  const part = usePart(name)
  const parts = useMemo(() => [...new Set(tokens.map(family))], [tokens])
  const used = useMemo(() => (focused ? usedSemantic(index, tokens) : []), [focused, index, tokens])
  const sel = useSelection()
  const scoped = sel && sel.component === name ? sel : null
  // Element without own tokens, e.g. `avatar-image`: the inspector falls back to the nearest part or the whole component
  const contextTokens = useMemo(
    () => (scoped?.context ? (index.components.get(scoped.context) ?? []).filter((t) => t.context === name) : []),
    [index, scoped?.context, name],
  )
  const borrowed = scoped && scoped.slot !== name && !partForSlot(scoped.component, scoped.slot, tokens)

  const groups = useMemo(() => {
    const needle = q.trim().toLowerCase()
    const map = new Map<string, CatalogToken[]>()
    for (const t of tokens) {
      if (needle && !t.cssVar.includes(needle)) continue
      const f = family(t)
      if (part && f !== part) continue
      map.set(f, [...(map.get(f) ?? []), t])
    }
    return [...map.entries()]
  }, [tokens, q, part])

  const modified = tokens.filter((t) => overrideOf(roller, t.cssVar, 'light') || overrideOf(roller, t.cssVar, 'dark'))

  return (
    <>
      <div className="flex items-center gap-2 px-3 pt-2">
        <Picker
          triggerLabel="Choose component"
          trigger={
            <>
              <span className="truncate font-medium">{name ?? 'Choose component'}</span>
              <ChevronRightIcon className="size-3 rotate-90 text-(--studio-muted-fg)" />
            </>
          }
          triggerClassName="h-8 flex-1 justify-between border border-(--studio-line) bg-(--studio-field) px-2.5 text-xs"
          items={index.componentNames.map((n) => ({ id: n, label: n, hint: `${index.components.get(n)?.length} tokens` }))}
          onPick={(n) => selectComponent(n)}
        />
        {modified.length > 0 && (
          <button
            type="button"
            onClick={() => modified.forEach((t) => resetStandard(t.cssVar))}
            className="h-8 cursor-pointer rounded-md px-2 text-[11px] text-(--studio-muted-fg) hover:bg-(--studio-muted) hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          >
            Reset {modified.length}
          </button>
        )}
      </div>
      <SelectionPath />
      {!name ? (
        <p className="px-3 py-4 text-xs text-(--studio-muted-fg)">
          Select a component on the canvas or in the layers list to edit all its tokens.
        </p>
      ) : (
        <>
          {parts.length > 1 && (
            <div role="group" aria-label="Component part" className="flex flex-wrap gap-1 px-3 pt-2">
              {[null, ...parts].map((p) => (
                <button
                  key={p ?? 'all'}
                  type="button"
                  aria-pressed={part === p}
                  onClick={() => setPart(name, p)}
                  className={cn(
                    'cursor-pointer rounded-full px-2 py-0.5 text-[11px] ring-1 ring-(--studio-line) focus-visible:ring-2 focus-visible:ring-ring',
                    part === p ? 'bg-primary/15 text-foreground' : 'text-(--studio-muted-fg) hover:text-foreground',
                  )}
                >
                  {p ?? 'All parts'}
                </button>
              ))}
            </div>
          )}
          {borrowed && (
            <p className="px-3 pt-2 text-[11px] text-(--studio-muted-fg)">
              <code className="font-mono">{scoped.slot}</code> has no own tokens. Showing{' '}
              {part ? (
                <>
                  part <code className="font-mono">{part}</code>
                </>
              ) : (
                <>
                  all of <code className="font-mono">{name}</code>
                </>
              )}
              .
            </p>
          )}
          {scoped?.context && (
            <section aria-label={`${name} in ${scoped.context}`} className="mx-3 mt-2 rounded-md border border-dashed border-(--studio-line) px-2.5 py-2">
              <h3 className="text-[11px] font-semibold uppercase tracking-wide text-(--studio-muted-fg)">
                {name} in {scoped.context}
              </h3>
              {contextTokens.length ? (
                <div className="-mx-2.5 mt-1">
                  {contextTokens.map((t) => (
                    <TokenField
                      key={t.cssVar}
                      token={t}
                      label={t.cssVar.replace(`${scoped.context}-${name}-`, '')}
                      override={overrideOf(roller, t.cssVar, mode)}
                      fallback={fallbackFor(t, mode)}
                      onChange={(v) => setEffective(t.cssVar, mode, v)}
                    />
                  ))}
                  <p className="px-2.5 pt-1 text-[11px] text-(--studio-muted-fg)">
                    Set by {scoped.context}; they win over the {name} tokens below.
                  </p>
                </div>
              ) : (
                <p className="mt-1 text-[11px] text-(--studio-muted-fg)">
                  No context tokens for {name} in {scoped.context} yet. Changes below apply to every {name}.
                </p>
              )}
            </section>
          )}
          <SearchBox value={q} onChange={setQ} />
          {scoped?.context && (
            <h3 className="px-3 pt-1 text-[11px] font-semibold uppercase tracking-wide text-(--studio-muted-fg)">{name} everywhere</h3>
          )}
          {groups.map(([fam, list]) => (
            <Section key={fam + (part ?? '')} title={fam} count={list.length} defaultOpen={groups.length <= 4 || !!q || !!part}>
              {list.map((t) => (
                <TokenField
                  key={t.cssVar}
                  token={t}
                  label={t.cssVar.replace(`${name}-`, '')}
                  override={overrideOf(roller, t.cssVar, mode)}
                  fallback={fallbackFor(t, mode)}
                  onChange={(v) => setEffective(t.cssVar, mode, v)}
                />
              ))}
            </Section>
          ))}
          {used.length > 0 && (
            <Section title="Used semantic tokens" count={used.length} defaultOpen>
              {used.map((t) => (
                <TokenField
                  key={t.cssVar}
                  token={t}
                  override={overrideOf(roller, t.cssVar, mode)}
                  fallback={fallbackFor(t, mode)}
                  onChange={(v) => setEffective(t.cssVar, mode, v)}
                />
              ))}
            </Section>
          )}
        </>
      )}
    </>
  )
}

// ─── Shell ───────────────────────────────────────────────────────────────────

export function Inspector({ index, mode, tab, onTab }: { index: CatalogIndex; mode: Mode; tab: Tab; onTab: (t: Tab) => void }) {
  const { workspace } = useRoller()
  const focused = workspace.selected
  if (focused) {
    return (
      <aside aria-label="Inspector" className="flex h-full min-h-0 w-[22rem] shrink-0 flex-col overflow-hidden border-l border-(--studio-line) bg-(--studio-panel)">
        <div className="flex h-9 shrink-0 items-center gap-2 border-b border-(--studio-line) px-3">
          <span className="min-w-0 flex-1 truncate text-xs font-semibold">{focused}</span>
          <span className="rounded bg-(--studio-muted) px-1.5 py-0.5 text-[11px] font-medium uppercase text-(--studio-muted-fg)">{mode}</span>
          <button
            type="button"
            onClick={() => selectComponent(null)}
            className="h-6 cursor-pointer rounded px-2 text-[11px] text-(--studio-muted-fg) hover:bg-(--studio-muted) hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          >
            All tokens
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto">
          <ComponentTab key={focused} index={index} mode={mode} focused={focused} />
        </div>
      </aside>
    )
  }
  return (
    <aside aria-label="Inspector" className="flex h-full min-h-0 w-[22rem] shrink-0 flex-col overflow-hidden border-l border-(--studio-line) bg-(--studio-panel)">
      <div role="tablist" aria-label="Token layer" className="grid shrink-0 grid-cols-3 border-b border-(--studio-line)">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            title={t.hint}
            onClick={() => onTab(t.id)}
            className={cn(
              'h-9 cursor-pointer border-b-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
              tab === t.id
                ? 'border-primary text-foreground'
                : 'border-transparent text-(--studio-muted-fg) hover:text-foreground',
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="flex items-center justify-between border-b border-(--studio-line) px-3 py-1.5 text-[11px] text-(--studio-muted-fg)">
        <span>{TABS.find((t) => t.id === tab)?.hint}</span>
        <span className="rounded bg-(--studio-muted) px-1.5 py-0.5 font-medium uppercase">{mode}</span>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto">
        {tab === 'standard' && <StandardTab index={index} mode={mode} />}
        {tab === 'theme' && <ThemeTab index={index} mode={mode} />}
        {tab === 'component' && <ComponentTab index={index} mode={mode} />}
      </div>
    </aside>
  )
}
