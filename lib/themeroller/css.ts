interface TokenEntry {
  path?: string[]
  subset: string
}
import {
  CUSTOM_THEME_NAME,
  DEFAULT_THEME_ID,
  type ModeValue,
  type RollerState,
  type ThemeDoc,
  type TokenOverrides,
} from './types'

// Repeated attribute/pseudo-classes raise specificity: built-in colour themes
// ([data-theme='blue'].dark …) live in the same layer and must not shadow user edits.
// Order: built-in theme < standard edits < custom theme.
const SELECTOR = `[data-theme='${CUSTOM_THEME_NAME}']`.repeat(4)

const decl = (name: string, value: string) => `  --${name}: ${value};`

function standardBlocks(overrides: TokenOverrides) {
  const light: string[] = []
  const dark: string[] = []
  for (const [cssVar, ov] of Object.entries(overrides)) {
    if (ov.deleted) continue
    const name = ov.newCssVar || cssVar
    if (!name) continue
    if (ov.value !== undefined && ov.value !== '') light.push(decl(name, ov.value))
    if (ov.darkValue !== undefined && ov.darkValue !== '') dark.push(decl(name, ov.darkValue))
  }
  return { light, dark }
}

function themeBlocks(theme: ThemeDoc | undefined) {
  const light: string[] = []
  const dark: string[] = []
  if (!theme) return { light, dark }
  const add = (cssVar: string, v: ModeValue) => {
    if (v.light) light.push(decl(cssVar, v.light))
    if (v.dark) dark.push(decl(cssVar, v.dark))
  }
  for (const [cssVar, v] of Object.entries(theme.vars)) add(cssVar, v)
  for (const tokens of Object.values(theme.comps))
    for (const [cssVar, v] of Object.entries(tokens)) add(cssVar, v)
  return { light, dark }
}

const block = (selector: string, lines: string[]) =>
  lines.length ? `  ${selector} {\n${lines.join('\n')}\n  }\n` : ''

/**
 * Compiles the whole roller state into one stylesheet.
 * Everything sits in the `theme-overrides` layer (declared in styles/globals.css),
 * so it wins over shipped tokens without any specificity tricks.
 *   standard → :root / .dark            (all themes)
 *   theme    → [data-theme='custom']    (only where the custom theme is active)
 */
export function compileCss(state: RollerState): string {
  if (state.activeThemeId === DEFAULT_THEME_ID) return ''
  const std = standardBlocks(state.standard)
  const theme = themeBlocks(state.themes[state.activeThemeId])
  const body = [
    block(':root:root:root', std.light),
    block('.dark:root:root', std.dark),
    block(SELECTOR, theme.light),
    block(`.dark ${SELECTOR},\n  ${SELECTOR}.dark`, theme.dark),
  ].join('')
  return body ? `@layer theme-overrides {\n${body}}\n` : ''
}

// ─── Theme JSON (same schema as tokens/themes/*.json) ────────────────────────

type Json = Record<string, unknown>

const leaf = (v: ModeValue): Json => ({
  $value: v.light ?? v.dark ?? '',
  ...(v.dark && v.light ? { $extensions: { mode: { dark: v.dark } } } : {}),
})

export function exportThemeJson(
  theme: ThemeDoc,
  catalog: Map<string, TokenEntry>,
): Json {
  const out: Json = { $description: theme.name }
  for (const [cssVar, v] of Object.entries(theme.vars)) out[cssVar] = leaf(v)

  const comp: Json = {}
  for (const tokens of Object.values(theme.comps)) {
    for (const [cssVar, v] of Object.entries(tokens)) {
      const path = catalog.get(cssVar)?.path ?? [cssVar]
      let node = comp
      path.forEach((key, i) => {
        if (i === path.length - 1) node[key] = leaf(v)
        else node = (node[key] ??= {}) as Json
      })
    }
  }
  if (Object.keys(comp).length) out.comp = comp
  return out
}

export function importThemeJson(
  json: Json,
  catalog: Map<string, TokenEntry>,
  name: string,
): Omit<ThemeDoc, 'id' | 'createdAt' | 'updatedAt'> {
  const vars: ThemeDoc['vars'] = {}
  const comps: ThemeDoc['comps'] = {}
  const read = (n: Json): ModeValue => {
    const dark = (n.$extensions as { mode?: { dark?: string } } | undefined)?.mode?.dark
    return { light: String(n.$value), ...(dark ? { dark } : {}) }
  }
  const walk = (node: Json, path: string[]) => {
    for (const [key, val] of Object.entries(node)) {
      if (key.startsWith('$') || !val || typeof val !== 'object') continue
      const next = [...path, key]
      if ('$value' in (val as Json)) {
        const cssVar = next.join('-')
        const subset = catalog.get(cssVar)?.subset ?? next[0]
        ;(comps[subset] ??= {})[cssVar] = read(val as Json)
      } else walk(val as Json, next)
    }
  }
  for (const [key, val] of Object.entries(json)) {
    if (key.startsWith('$') || !val || typeof val !== 'object') continue
    if (key === 'context') continue
    if (key === 'comp') walk(val as Json, [])
    else if ('$value' in (val as Json)) vars[key] = read(val as Json)
  }
  return { name: (json.$description as string) || name, vars, comps }
}

export function exportCss(state: RollerState): string {
  return compileCss(state) || '/* no overrides */\n'
}
