'use client'

import { useSyncExternalStore } from 'react'
import { compileCss } from './css'
import { CSS_KEY, STATE_KEY } from './constants'
import {
  type ModeValue,
  type PersistMode,
  type RollerState,
  type ThemeDoc,
  type TokenOverride,
  type Workspace,
  DEFAULT_THEME_ID,
} from './types'

const LEGACY_KEY = 'toui:token-overrides'
const HISTORY_LIMIT = 60
const COALESCE_MS = 700

export const DEFAULT_COMPONENTS = [
  'button',
  'badge',
  'input',
  'card',
  'alert',
  'tabs',
  'switch',
  'checkbox',
]

const now = () => Date.now()
const uid = () => Math.random().toString(36).slice(2, 9)

export function createTheme(name: string, seed?: Partial<ThemeDoc>): ThemeDoc {
  return {
    id: uid(),
    name,
    createdAt: now(),
    updatedAt: now(),
    vars: {},
    comps: {},
    ...seed,
  }
}

const defaultTheme = () => createTheme('Default (shadcn)', { id: DEFAULT_THEME_ID })

const withDefault = (s: RollerState): RollerState =>
  s.themes[DEFAULT_THEME_ID] ? s : { ...s, themes: { [DEFAULT_THEME_ID]: defaultTheme(), ...s.themes } }

/** Older versions kept roller edits in a global layer: move them into a theme of their own */
function migrateStandard(s: RollerState): RollerState {
  const vars: ThemeDoc['vars'] = {}
  const rest: RollerState['standard'] = {}
  for (const [cssVar, o] of Object.entries(s.standard)) {
    if (o.newCssVar || o.deleted || (o.value === undefined && o.darkValue === undefined)) rest[cssVar] = o
    else vars[cssVar] = { ...(o.value !== undefined && { light: o.value }), ...(o.darkValue !== undefined && { dark: o.darkValue }) }
  }
  if (!Object.keys(vars).length) return s
  const t = createTheme('Previous overrides', { vars })
  return { ...s, standard: rest, themes: { ...s.themes, [t.id]: t } }
}

function initialState(): RollerState {
  const theme = defaultTheme()
  return {
    version: 1,
    standard: {},
    themes: { [theme.id]: theme },
    activeThemeId: theme.id,
    workspace: {
      components: DEFAULT_COMPONENTS,
      solo: null,
      hidden: [],
      selected: null,
    },
    persist: 'local',
  }
}

const INITIAL = initialState()
let state: RollerState = INITIAL
let past: RollerState[] = []
let future: RollerState[] = []
let lastKey = ''
let lastAt = 0
let hydrated = false
const listeners = new Set<() => void>()

const emit = () => listeners.forEach((l) => l())

// ─── Persistence ─────────────────────────────────────────────────────────────

function storage(mode: PersistMode): Storage | null {
  try {
    return mode === 'session' ? sessionStorage : localStorage
  } catch {
    return null
  }
}

function persist(s: RollerState) {
  const target = storage(s.persist)
  const other = storage(s.persist === 'session' ? 'local' : 'session')
  if (!target) return
  try {
    target.setItem(STATE_KEY, JSON.stringify(s))
    target.setItem(CSS_KEY, compileCss(s))
    other?.removeItem(STATE_KEY)
    other?.removeItem(CSS_KEY)
  } catch {
    // quota / private mode: keep working in memory
  }
}

function readPersisted(): RollerState | null {
  for (const mode of ['session', 'local'] as const) {
    try {
      const raw = storage(mode)?.getItem(STATE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as RollerState
        if (parsed?.version === 1) return migrateStandard(withDefault({ ...parsed, persist: mode }))
      }
    } catch {
      // corrupted entry: ignore
    }
  }
  return null
}

/** Reads storage once on the client; migrates the old token-table overrides. */
export function hydrate() {
  if (hydrated || typeof window === 'undefined') return
  hydrated = true
  let next = readPersisted()
  if (!next) {
    try {
      const legacy = localStorage.getItem(LEGACY_KEY)
      if (legacy) next = { ...initialState(), standard: JSON.parse(legacy) }
    } catch {
      // ignore
    }
  }
  if (next) {
    state = next
    emit()
  }
  window.addEventListener('storage', (e) => {
    if (e.key !== STATE_KEY && e.key !== null) return
    const fresh = readPersisted()
    if (fresh) {
      state = fresh
      emit()
    }
  })
}

// ─── Store core ──────────────────────────────────────────────────────────────

export const getState = () => state
export const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

export function useRoller(): RollerState {
  return useSyncExternalStore(subscribe, getState, () => INITIAL)
}

function commit(next: RollerState, coalesceKey?: string) {
  const t = now()
  const coalesce = coalesceKey && coalesceKey === lastKey && t - lastAt < COALESCE_MS
  if (!coalesce) {
    past = [...past.slice(-(HISTORY_LIMIT - 1)), state]
    future = []
  }
  lastKey = coalesceKey ?? ''
  lastAt = t
  state = next
  persist(state)
  emit()
}

export const canUndo = () => past.length > 0
export const canRedo = () => future.length > 0

export function undo() {
  const prev = past[past.length - 1]
  if (!prev) return
  future = [state, ...future]
  past = past.slice(0, -1)
  state = prev
  lastKey = ''
  persist(state)
  emit()
}

export function redo() {
  const next = future[0]
  if (!next) return
  past = [...past, state]
  future = future.slice(1)
  state = next
  lastKey = ''
  persist(state)
  emit()
}

/** Re-render subscribers when history availability changes */
export function useHistoryFlags() {
  useRoller()
  return { canUndo: canUndo(), canRedo: canRedo() }
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

const activeTheme = (s: RollerState) => s.themes[s.activeThemeId]

/** The default theme is read-only: the first edit forks an editable theme */
function ensureEditable() {
  if (state.activeThemeId !== DEFAULT_THEME_ID) return
  addTheme(createTheme('My theme'))
}

function withTheme(s: RollerState, fn: (t: ThemeDoc) => ThemeDoc): RollerState {
  const t = activeTheme(s)
  if (!t) return s
  return {
    ...s,
    themes: { ...s.themes, [t.id]: { ...fn(t), updatedAt: now() } },
  }
}

function setMode(prev: ModeValue | undefined, mode: 'light' | 'dark', value: string | undefined) {
  const next: ModeValue = { ...prev }
  if (value === undefined || value === '') delete next[mode]
  else next[mode] = value
  return next.light || next.dark ? next : undefined
}

// ─── Standard layer (a, c) ───────────────────────────────────────────────────

export function setStandard(cssVar: string, update: TokenOverride, coalesce = true) {
  commit(
    { ...state, standard: { ...state.standard, [cssVar]: { ...state.standard[cssVar], ...update } } },
    coalesce ? `std:${cssVar}` : undefined,
  )
}

/** Roller edits belong to the active theme, so the default theme stays pristine and themes stay independent */
export function setStandardMode(cssVar: string, mode: 'light' | 'dark', value: string | undefined) {
  setThemeVar(cssVar, mode, value)
}

export function resetStandard(cssVar: string) {
  const standard = { ...state.standard }
  delete standard[cssVar]
  commit({ ...state, standard })
}

export function deleteStandard(cssVar: string) {
  setStandard(cssVar, { deleted: true }, false)
}

// ─── Theme layer (b) ─────────────────────────────────────────────────────────

export function setThemeVar(cssVar: string, mode: 'light' | 'dark', value: string | undefined) {
  ensureEditable()
  commit(
    withTheme(state, (t) => {
      const vars = { ...t.vars }
      const v = setMode(vars[cssVar], mode, value)
      if (v) vars[cssVar] = v
      else delete vars[cssVar]
      return { ...t, vars }
    }),
    `theme:${cssVar}:${mode}`,
  )
}

export function setThemeComp(subset: string, cssVar: string, mode: 'light' | 'dark', value: string | undefined) {
  ensureEditable()
  commit(
    withTheme(state, (t) => {
      const group = { ...t.comps[subset] }
      const v = setMode(group[cssVar], mode, value)
      if (v) group[cssVar] = v
      else delete group[cssVar]
      return { ...t, comps: { ...t.comps, [subset]: group } }
    }),
    `comp:${cssVar}:${mode}`,
  )
}

/**
 * What the user sees for a token: the active theme beats the standard layer
 * (`[data-theme='custom']` sits below `:root` in specificity), so edits go where the value lives.
 */
export function overrideOf(s: RollerState, cssVar: string, mode: 'light' | 'dark'): string | undefined {
  if (s.activeThemeId === DEFAULT_THEME_ID) return undefined
  const theme = s.themes[s.activeThemeId]
  // a light-only theme value also applies in dark mode (see compileCss)
  const fromTheme = (v?: ModeValue) => (mode === 'dark' ? (v?.dark ?? v?.light) : v?.light)
  const t =
    fromTheme(theme?.vars[cssVar]) ??
    Object.values(theme?.comps ?? {})
      .map((g) => fromTheme(g[cssVar]))
      .find((v) => v !== undefined)
  if (t !== undefined) return t
  const o = s.standard[cssVar]
  return mode === 'dark' ? o?.darkValue : o?.value
}

export function setEffective(cssVar: string, mode: 'light' | 'dark', value: string | undefined) {
  const theme = state.themes[state.activeThemeId]
  if (theme?.vars[cssVar]) return setThemeVar(cssVar, mode, value)
  const group = Object.entries(theme?.comps ?? {}).find(([, g]) => g[cssVar])
  if (group) return setThemeComp(group[0], cssVar, mode, value)
  setStandardMode(cssVar, mode, value)
}

/** Adds an (empty) overridable component group to the theme */
export function addThemeComponent(subset: string) {
  ensureEditable()
  commit(
    withTheme(state, (t) => (t.comps[subset] ? t : { ...t, comps: { ...t.comps, [subset]: {} } })),
  )
}

export function removeThemeComponent(subset: string) {
  ensureEditable()
  commit(
    withTheme(state, (t) => {
      const comps = { ...t.comps }
      delete comps[subset]
      return { ...t, comps }
    }),
  )
}

export function removeThemeToken(subset: string, cssVar: string) {
  ensureEditable()
  commit(
    withTheme(state, (t) => {
      const group = { ...t.comps[subset] }
      delete group[cssVar]
      return { ...t, comps: { ...t.comps, [subset]: group } }
    }),
  )
}

// ─── Theme management ────────────────────────────────────────────────────────

export function addTheme(theme: ThemeDoc, activate = true) {
  commit({
    ...state,
    themes: { ...state.themes, [theme.id]: theme },
    activeThemeId: activate ? theme.id : state.activeThemeId,
  })
}

export function duplicateTheme(id = state.activeThemeId) {
  const src = state.themes[id]
  if (!src) return
  addTheme(createTheme(`${src.name} copy`, { vars: { ...src.vars }, comps: structuredClone(src.comps) }))
}

export function renameTheme(name: string, id = state.activeThemeId) {
  const t = state.themes[id]
  if (!t || id === DEFAULT_THEME_ID) return
  commit({ ...state, themes: { ...state.themes, [id]: { ...t, name, updatedAt: now() } } }, `rename:${id}`)
}

export function deleteTheme(id: string) {
  const ids = Object.keys(state.themes)
  if (ids.length <= 1 || id === DEFAULT_THEME_ID) return
  const themes = { ...state.themes }
  delete themes[id]
  commit({
    ...state,
    themes,
    activeThemeId: state.activeThemeId === id ? DEFAULT_THEME_ID : state.activeThemeId,
  })
}

export function setActiveTheme(id: string) {
  if (state.themes[id]) commit({ ...state, activeThemeId: id })
}

// ─── Workspace ───────────────────────────────────────────────────────────────

function setWorkspace(patch: Partial<Workspace>) {
  commit({ ...state, workspace: { ...state.workspace, ...patch } })
}

export function addComponent(name: string) {
  const w = state.workspace
  if (w.components.includes(name)) return setWorkspace({ selected: name })
  setWorkspace({ components: [...w.components, name], selected: name })
}

export function removeComponent(name: string) {
  const w = state.workspace
  setWorkspace({
    components: w.components.filter((c) => c !== name),
    hidden: w.hidden.filter((c) => c !== name),
    solo: w.solo === name ? null : w.solo,
    selected: w.selected === name ? null : w.selected,
  })
}

export function toggleHidden(name: string) {
  const w = state.workspace
  setWorkspace({
    hidden: w.hidden.includes(name) ? w.hidden.filter((c) => c !== name) : [...w.hidden, name],
  })
}

export function setSolo(name: string | null) {
  setWorkspace({ solo: name, ...(name ? { selected: name } : {}) })
}

export function selectComponent(name: string | null) {
  setWorkspace({ selected: name })
}

export function setComponents(components: string[]) {
  setWorkspace({ components })
}

// ─── Global ──────────────────────────────────────────────────────────────────

export function setPersistMode(mode: PersistMode) {
  commit({ ...state, persist: mode })
}

export function resetAll() {
  commit({ ...initialState(), persist: state.persist })
}

export function resetTheme() {
  commit(withTheme(state, (t) => ({ ...t, vars: {}, comps: {} })))
}

export function replaceState(next: RollerState) {
  commit(next)
}
