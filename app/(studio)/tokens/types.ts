export type TokenSet = 'base' | 'semantic' | 'component' | 'theme'

export interface TokenEntry {
  cssVar: string
  /** Path inside the source JSON, e.g. ['button','height','md'] */
  path?: string[]
  type: string
  value: string
  darkValue?: string
  group: string
  set: TokenSet
  subset: string
  /** Relative path to the source JSON file, e.g. "semantic/colors.json" */
  sourceFile: string
  /** Component part from `$parts` this token belongs to, e.g. "header" for card-header-px */
  part?: string
  /** Child component this token is passed to via `$contexts`, e.g. "button" for input-group-button-height-xs */
  context?: string
  // palette-specific
  scale?: string
  step?: string
  // runtime
  isModified?: boolean
  isDeleted?: boolean
  /** Overridden display name (stored cssVar key stays unchanged) */
  displayName?: string
}

export interface TokenOverride {
  value?: string
  darkValue?: string
  /** Renamed cssVar label */
  newCssVar?: string
  deleted?: boolean
}

export type TokenOverrides = Record<string, TokenOverride>
