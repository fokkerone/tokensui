'use client'

import { useEffect, useId, useMemo, useState } from 'react'
import {
  AlertCircleIcon,
  CheckCircle2Icon,
  EyeIcon,
  EyeOffIcon,
  Loader2Icon,
  PlugZapIcon,
  SearchIcon,
  UploadCloudIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { buildPenpotPayload } from '@/lib/penpot/build'
import { useRoller } from '@/lib/themeroller/store'
import { DEFAULT_THEME_ID, type ModeValue, type RollerState } from '@/lib/themeroller/types'
import { indexCatalog, type CatalogIndex, type CatalogToken } from '../../themeroller/catalog'
import { shipped, type Mode } from '../token-values'

const SETTINGS_KEY = 'toui:penpot'
const TOKEN_KEY = 'toui:penpot-token'
const DEFAULT_URL = 'https://design.penpot.app'

const FIELD =
  'h-8 w-full rounded-md border border-(--studio-line) bg-(--studio-field) px-2.5 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
const BUTTON =
  'inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-md px-3 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50'

interface Settings {
  url: string
  file: string
  theme: string
  components: string[] | null
}

type Status =
  | { kind: 'idle' }
  | { kind: 'busy'; text: string }
  | { kind: 'ok'; text: string }
  | { kind: 'error'; text: string }

interface ThemeLayer {
  vars: Record<string, ModeValue>
  comps: Record<string, Record<string, ModeValue>>
}

/** Same mapping the Themeroller uses when it copies a shipped theme */
function shippedLayer(index: CatalogIndex, name: string): ThemeLayer {
  const layer: ThemeLayer = { vars: {}, comps: {} }
  for (const t of index.shipped.get(name) ?? []) {
    const value = { light: t.value, ...(t.darkValue ? { dark: t.darkValue } : {}) }
    if (t.path?.[0] === 'comp') {
      const cssVar = t.path.slice(1).join('-')
      const subset = index.byVar.get(cssVar)?.subset ?? t.path[1]
      ;(layer.comps[subset] ??= {})[cssVar] = value
    } else if (t.path?.[0] !== 'context' && index.byVar.has(t.cssVar)) layer.vars[t.cssVar] = value
  }
  return layer
}

/** Value a token has under the chosen theme: theme layer, then the user's standard edits, then the shipped value */
function valueReader(index: CatalogIndex, roller: RollerState, themeId: string) {
  const saved = roller.themes[themeId]
  const layer = themeId === DEFAULT_THEME_ID ? null : saved ? saved : index.shipped.has(themeId) ? shippedLayer(index, themeId) : null
  const standard = saved && themeId !== DEFAULT_THEME_ID ? roller.standard : {}
  const pick = (v: ModeValue | undefined, mode: Mode) => (mode === 'dark' ? (v?.dark ?? v?.light) : v?.light)
  return (cssVar: string, mode: Mode) => {
    const t = index.byVar.get(cssVar)
    if (!t) return undefined
    const fromLayer =
      layer && (pick(layer.vars[cssVar], mode) ?? Object.values(layer.comps).map((g) => pick(g[cssVar], mode)).find((v) => v !== undefined))
    if (fromLayer !== undefined && fromLayer !== null) return fromLayer
    const o = standard[cssVar]
    return (mode === 'dark' ? o?.darkValue : o?.value) ?? shipped(t, mode)
  }
}

function load<T>(key: string, storage: () => Storage): T | null {
  try {
    const raw = storage().getItem(key)
    return raw ? (JSON.parse(raw) as T) : null
  } catch {
    return null
  }
}

async function post<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  const data = await res.json().catch(() => ({ error: `Request failed (${res.status}).` }))
  if (!res.ok) throw new Error(data.error ?? `Request failed (${res.status}).`)
  return data as T
}

interface CheckResult {
  user: string
  file: { id: string; name: string; team: string; project?: string }
  existingSets: string[] | null
}
interface SyncResult {
  file: { name: string }
  sets: number
  tokens: number
  themes: number
}

export function PenpotSync({ catalog, patterns }: { catalog: CatalogToken[]; patterns: string[] }) {
  const index = useMemo(() => indexCatalog(catalog), [catalog])
  const roller = useRoller()
  const ids = { url: useId(), file: useId(), token: useId(), theme: useId(), remember: useId() }

  const [settings, setSettings] = useState<Settings>({ url: DEFAULT_URL, file: '', theme: DEFAULT_THEME_ID, components: null })
  const [token, setToken] = useState('')
  const [remember, setRemember] = useState(false)
  const [showToken, setShowToken] = useState(false)
  const [query, setQuery] = useState('')
  const [check, setCheck] = useState<Status>({ kind: 'idle' })
  const [sync, setSync] = useState<Status>({ kind: 'idle' })
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const saved = load<Partial<Settings>>(SETTINGS_KEY, () => localStorage)
    const kept = load<string>(TOKEN_KEY, () => localStorage)
    if (saved) setSettings((s) => ({ ...s, ...saved }))
    if (kept) {
      setToken(kept)
      setRemember(true)
    } else setToken(load<string>(TOKEN_KEY, () => sessionStorage) ?? '')
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (!loaded) return
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
  }, [settings, loaded])

  useEffect(() => {
    if (!loaded) return
    const [keep, drop] = remember ? [localStorage, sessionStorage] : [sessionStorage, localStorage]
    drop.removeItem(TOKEN_KEY)
    if (token) keep.setItem(TOKEN_KEY, JSON.stringify(token))
    else keep.removeItem(TOKEN_KEY)
  }, [token, remember, loaded])

  const update = (patch: Partial<Settings>) => {
    setSettings((s) => ({ ...s, ...patch }))
    if ('url' in patch || 'file' in patch) setCheck({ kind: 'idle' })
    setSync({ kind: 'idle' })
  }

  const themes = useMemo(() => {
    const saved = Object.values(roller.themes)
      .filter((t) => t.id !== DEFAULT_THEME_ID)
      .map((t) => ({ id: t.id, label: t.name }))
    const builtIn = [...index.shipped.keys()].map((n) => ({ id: n, label: `${n[0].toUpperCase()}${n.slice(1)}` }))
    return { saved, builtIn }
  }, [roller.themes, index])
  const themeLabel =
    settings.theme === DEFAULT_THEME_ID
      ? 'Default'
      : ([...themes.saved, ...themes.builtIn].find((t) => t.id === settings.theme)?.label ?? 'Default')

  const all = index.componentNames
  const selected = useMemo(() => new Set(settings.components ?? all), [settings.components, all])
  const visible = all.filter((n) => n.includes(query.trim().toLowerCase()))
  const patternSet = useMemo(() => new Set(patterns), [patterns])
  const toggle = (name: string) => {
    const next = new Set(selected)
    if (next.has(name)) next.delete(name)
    else next.add(name)
    update({ components: all.filter((n) => next.has(n)) })
  }

  const payload = useMemo(() => {
    const valueOf = valueReader(index, roller, settings.theme)
    return buildPenpotPayload({
      tokens: catalog.filter((t) => t.set !== 'theme'),
      valueOf,
      components: [...selected],
      themeName: themeLabel,
    })
  }, [index, roller, settings.theme, catalog, selected, themeLabel])
  const tokenCount = payload.sets.reduce((n, s) => n + s.tokens.length, 0)

  const conn = { url: settings.url, file: settings.file, token }
  const ready = Boolean(settings.url.trim() && settings.file.trim() && token.trim())
  const busy = check.kind === 'busy' || sync.kind === 'busy'

  const runCheck = async () => {
    setCheck({ kind: 'busy', text: 'Checking connection…' })
    try {
      const r = await post<CheckResult>('/api/penpot/check', conn)
      const where = [r.file.team, r.file.project].filter(Boolean).join(' / ')
      const ours = r.existingSets?.filter((s) => s.startsWith('Token UI/')).length ?? 0
      setCheck({
        kind: 'ok',
        text: `Connected as ${r.user}. Found "${r.file.name}"${where ? ` in ${where}` : ''}.${ours ? ` ${ours} Token UI sets will be updated.` : ''}`,
      })
    } catch (e) {
      setCheck({ kind: 'error', text: (e as Error).message })
    }
  }

  const runSync = async () => {
    setSync({ kind: 'busy', text: `Syncing ${tokenCount} tokens…` })
    try {
      const r = await post<SyncResult>('/api/penpot/sync', { ...conn, payload: { sets: payload.sets, themes: payload.themes } })
      setSync({ kind: 'ok', text: `Synced ${r.tokens} tokens in ${r.sets} sets and ${r.themes} themes to "${r.file.name}".` })
    } catch (e) {
      setSync({ kind: 'error', text: (e as Error).message })
    }
  }

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto flex max-w-3xl flex-col gap-4 px-4 py-8">
        <header className="flex flex-col gap-1">
          <h1 className="text-lg font-semibold">Sync to Penpot</h1>
          <p className="text-[13px] text-(--studio-muted-fg)">
            Writes all base and semantic tokens, the components you pick and a theme into a Penpot file as token sets. Sets under{' '}
            <code className="rounded bg-(--studio-muted) px-1 font-mono text-[12px]">Token UI/</code> are replaced; other sets in the file stay as
            they are.
          </p>
        </header>

        <Section title="Connection" step={1}>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field id={ids.url} label="Penpot URL" hint="Your Penpot instance">
              <input
                id={ids.url}
                type="url"
                inputMode="url"
                autoComplete="url"
                spellCheck={false}
                value={settings.url}
                onChange={(e) => update({ url: e.target.value })}
                placeholder={DEFAULT_URL}
                className={FIELD}
              />
            </Field>
            <Field id={ids.file} label="File name" hint="An existing file, or its URL">
              <input
                id={ids.file}
                type="text"
                autoComplete="off"
                spellCheck={false}
                value={settings.file}
                onChange={(e) => update({ file: e.target.value })}
                placeholder="Design system"
                className={FIELD}
              />
            </Field>
          </div>
          <Field
            id={ids.token}
            label="Access token"
            hint={
              <>
                Create one in Penpot under Your account → Access tokens.{' '}
                {settings.url && (
                  <a
                    href={`${settings.url.replace(/\/+$/, '')}/#/settings/access-tokens`}
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-2 hover:text-foreground"
                  >
                    Open settings
                  </a>
                )}
              </>
            }
          >
            <div className="relative">
              <input
                id={ids.token}
                type={showToken ? 'text' : 'password'}
                autoComplete="off"
                spellCheck={false}
                value={token}
                onChange={(e) => {
                  setToken(e.target.value)
                  setCheck({ kind: 'idle' })
                }}
                className={cn(FIELD, 'pr-9 font-mono')}
              />
              <button
                type="button"
                onClick={() => setShowToken((v) => !v)}
                aria-label={showToken ? 'Hide access token' : 'Show access token'}
                aria-pressed={showToken}
                className="absolute inset-y-0 right-0 flex w-8 cursor-pointer items-center justify-center rounded-r-md text-(--studio-muted-fg) hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {showToken ? <EyeOffIcon className="size-3.5" /> : <EyeIcon className="size-3.5" />}
              </button>
            </div>
          </Field>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label htmlFor={ids.remember} className="flex cursor-pointer items-center gap-2 text-xs text-(--studio-muted-fg)">
              <input
                id={ids.remember}
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="size-3.5 cursor-pointer accent-foreground"
              />
              Remember token on this device
            </label>
            <button
              type="button"
              onClick={runCheck}
              disabled={!ready || busy}
              className={cn(BUTTON, 'border border-(--studio-line) bg-(--studio-field) hover:bg-(--studio-muted)')}
            >
              {check.kind === 'busy' ? <Loader2Icon className="size-3.5 animate-spin" /> : <PlugZapIcon className="size-3.5" />}
              Check connection
            </button>
          </div>
          <StatusLine status={check} />
        </Section>

        <Section title="Theme" step={2}>
          <Field id={ids.theme} label="Theme" hint="Its values replace the defaults. Light and Dark become Penpot themes.">
            <select
              id={ids.theme}
              value={settings.theme}
              onChange={(e) => update({ theme: e.target.value })}
              className={cn(FIELD, 'cursor-pointer sm:w-64')}
            >
              <option value={DEFAULT_THEME_ID}>Default</option>
              {themes.saved.length > 0 && (
                <optgroup label="Your themes">
                  {themes.saved.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.label}
                    </option>
                  ))}
                </optgroup>
              )}
              <optgroup label="Built-in themes">
                {themes.builtIn.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </optgroup>
            </select>
          </Field>
        </Section>

        <Section
          title="Components and patterns"
          step={3}
          aside={
            <span className="text-xs tabular-nums text-(--studio-muted-fg)">
              {selected.size} of {all.length}
            </span>
          }
        >
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative min-w-48 flex-1">
              <SearchIcon aria-hidden className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-(--studio-muted-fg)" />
              <input
                type="search"
                aria-label="Filter components"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter components…"
                className={cn(FIELD, 'pl-8')}
              />
            </div>
            <button type="button" onClick={() => update({ components: null })} className={cn(BUTTON, 'hover:bg-(--studio-muted)')}>
              Select all
            </button>
            <button type="button" onClick={() => update({ components: [] })} className={cn(BUTTON, 'hover:bg-(--studio-muted)')}>
              Clear
            </button>
          </div>
          <ul className="grid grid-cols-2 gap-1 sm:grid-cols-3" aria-label="Components">
            {visible.map((name) => (
              <li key={name}>
                <label className="flex h-8 cursor-pointer items-center gap-2 rounded-md px-2 text-xs hover:bg-(--studio-muted)">
                  <input
                    type="checkbox"
                    checked={selected.has(name)}
                    onChange={() => toggle(name)}
                    className="size-3.5 cursor-pointer accent-foreground"
                  />
                  <span className="min-w-0 flex-1 truncate">{name}</span>
                  {patternSet.has(name) && (
                    <span className="rounded border border-(--studio-line) px-1 text-[10px] text-(--studio-muted-fg)">pattern</span>
                  )}
                  <span className="text-[10px] tabular-nums text-(--studio-muted-fg)">{index.components.get(name)?.length ?? 0}</span>
                </label>
              </li>
            ))}
            {!visible.length && <li className="col-span-full py-4 text-center text-xs text-(--studio-muted-fg)">No component matches.</li>}
          </ul>
        </Section>

        <div className="sticky bottom-0 -mx-4 flex flex-col gap-2 border-t border-(--studio-line) bg-(--studio-panel) px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-(--studio-muted-fg)">
              <span className="font-medium text-foreground tabular-nums">{tokenCount}</span> tokens in{' '}
              <span className="font-medium text-foreground tabular-nums">{payload.sets.length}</span> sets, theme{' '}
              <span className="font-medium text-foreground">{themeLabel}</span>
              {payload.skipped.length > 0 && (
                <span title={payload.skipped.map((s) => `${s.cssVar}: ${s.reason}`).join('\n')}>
                  {' '}
                  · {payload.skipped.length} skipped (no Penpot equivalent)
                </span>
              )}
            </p>
            <button
              type="button"
              onClick={runSync}
              disabled={!ready || busy || check.kind !== 'ok'}
              title={check.kind !== 'ok' ? 'Check the connection first' : undefined}
              className={cn(BUTTON, 'bg-foreground text-background hover:bg-foreground/85')}
            >
              {sync.kind === 'busy' ? <Loader2Icon className="size-3.5 animate-spin" /> : <UploadCloudIcon className="size-3.5" />}
              Sync to Penpot
            </button>
          </div>
          <StatusLine status={sync} />
        </div>
      </div>
    </div>
  )
}

function Section({ title, step, aside, children }: { title: string; step: number; aside?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section aria-labelledby={`penpot-step-${step}`} className="flex flex-col gap-3 rounded-lg border border-(--studio-line) bg-(--studio-field) p-4">
      <div className="flex items-center gap-2">
        <span aria-hidden className="flex size-5 items-center justify-center rounded-full bg-(--studio-muted) text-[11px] font-medium tabular-nums">
          {step}
        </span>
        <h2 id={`penpot-step-${step}`} className="flex-1 text-sm font-medium">
          {title}
        </h2>
        {aside}
      </div>
      {children}
    </section>
  )
}

function Field({ id, label, hint, children }: { id: string; label: string; hint?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-medium">
        {label}
      </label>
      {children}
      {hint && <p className="text-[11px] text-(--studio-muted-fg)">{hint}</p>}
    </div>
  )
}

function StatusLine({ status }: { status: Status }) {
  return (
    <p role="status" aria-live="polite" className={cn('flex items-start gap-1.5 text-xs', status.kind === 'idle' && 'sr-only')}>
      {status.kind === 'ok' && <CheckCircle2Icon aria-hidden className="mt-px size-3.5 shrink-0 text-(--studio-ok)" />}
      {status.kind === 'error' && <AlertCircleIcon aria-hidden className="mt-px size-3.5 shrink-0 text-destructive" />}
      {status.kind === 'busy' && <Loader2Icon aria-hidden className="mt-px size-3.5 shrink-0 animate-spin" />}
      <span className={status.kind === 'error' ? 'text-destructive' : undefined}>{status.kind === 'idle' ? '' : status.text}</span>
    </p>
  )
}
