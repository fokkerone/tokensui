export interface ModeValue {
  light?: string
  dark?: string
}

/** Standard-layer override (a): applies to :root / .dark, i.e. every theme */
export interface TokenOverride {
  value?: string
  darkValue?: string
  /** Renamed css variable (token table feature) */
  newCssVar?: string
  deleted?: boolean
}

export type TokenOverrides = Record<string, TokenOverride>

/**
 * Theme document (b). Maps 1:1 onto the shipped theme JSON format:
 *   vars  → flat semantic keys (`primary`, `radius`, …)
 *   comps → `comp.<name>.<token>` keys, grouped by component (catalog subset)
 */
export interface ThemeDoc {
  id: string
  name: string
  createdAt: number
  updatedAt: number
  vars: Record<string, ModeValue>
  comps: Record<string, Record<string, ModeValue>>
}

export interface Workspace {
  /** Components shown on the canvas, in order */
  components: string[]
  /** Component edited in isolation, null = show all */
  solo: string | null
  /** Components on the canvas but hidden */
  hidden: string[]
  /** Selected component for the inspector's component tab */
  selected: string | null
}

export type PersistMode = 'local' | 'session'

export interface RollerState {
  version: 1
  /** (a) + (c): default overrides of semantic and component tokens */
  standard: TokenOverrides
  /** (b): editable themes, the active one is emitted as [data-theme='custom'] */
  themes: Record<string, ThemeDoc>
  activeThemeId: string
  workspace: Workspace
  persist: PersistMode
}

export const CUSTOM_THEME_NAME = 'custom'

/** Pristine shadcn defaults: read-only, emits no CSS. Editing forks a new theme. */
export const DEFAULT_THEME_ID = 'shadcn-default'
