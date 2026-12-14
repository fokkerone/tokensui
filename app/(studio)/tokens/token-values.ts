import { overrideOf } from '@/lib/themeroller/store'
import type { RollerState } from '@/lib/themeroller/types'
import type { CatalogIndex, CatalogToken } from '../themeroller/catalog'

export type Mode = 'light' | 'dark'

export const shipped = (t: CatalogToken, mode: Mode) => (mode === 'dark' ? (t.darkValue ?? t.value) : t.value)
export const effective = (s: RollerState, t: CatalogToken, mode: Mode) => overrideOf(s, t.cssVar, mode) ?? shipped(t, mode)
export const modified = (s: RollerState, t: CatalogToken) =>
  overrideOf(s, t.cssVar, 'light') !== undefined || overrideOf(s, t.cssVar, 'dark') !== undefined

const VAR_REF = /var\(--([\w-]+)\s*(?:,\s*([^()]*(?:\([^()]*\))*[^()]*))?\)/g
const VAR_NAME = /var\(--([\w-]+)/g

/** Follows `var(--x)` through the catalog, so swatches show the mode's colour, not the page's */
export function resolve(index: CatalogIndex, s: RollerState, value: string, mode: Mode, depth = 0): string {
  if (depth > 8) return value
  return value.replace(VAR_REF, (all, name: string, fb?: string) => {
    const t = index.byVar.get(name)
    if (t) return resolve(index, s, effective(s, t, mode), mode, depth + 1)
    return fb ? resolve(index, s, fb, mode, depth + 1) : all
  })
}

/** Catalog tokens a value points at via `var(--x)` (aliases), in order of appearance */
export function referencesOf(index: CatalogIndex, values: string[]): CatalogToken[] {
  const seen = new Map<string, CatalogToken>()
  for (const v of values)
    for (const m of String(v).matchAll(VAR_NAME)) {
      const t = index.byVar.get(m[1])
      if (t && !seen.has(t.cssVar)) seen.set(t.cssVar, t)
    }
  return [...seen.values()]
}

/** Catalog tokens whose shipped value points at `cssVar` */
export function referrersOf(index: CatalogIndex, cssVar: string): CatalogToken[] {
  const re = new RegExp(`var\\(--${cssVar.replace(/[-\\^$*+?.()|[\]{}]/g, '\\$&')}[\\s,)]`)
  return [...index.byVar.values()].filter((t) => t.cssVar !== cssVar && (re.test(t.value) || re.test(t.darkValue ?? '')))
}
