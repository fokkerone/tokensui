import { splitTop, toPenpotColor } from './color'

/** The slice of a catalog token the Penpot export needs */
export interface SourceToken {
  cssVar: string
  type: string
  set: 'base' | 'semantic' | 'component' | 'theme'
  subset: string
}

export type Mode = 'light' | 'dark'

export type PenpotTokenType =
  | 'color'
  | 'dimensions'
  | 'sizing'
  | 'spacing'
  | 'border-radius'
  | 'stroke-width'
  | 'font-size'
  | 'letter-spacing'
  | 'number'
  | 'font-weight'
  | 'font-family'
  | 'shadow'
  | 'text-case'

export interface PenpotShadow {
  offsetX: string
  offsetY: string
  blur: string
  spread: string
  color: string
  inset: boolean
}

export type PenpotValue = string | string[] | PenpotShadow[]

export interface PenpotToken {
  name: string
  type: PenpotTokenType
  value: PenpotValue
  description?: string
}

export interface PenpotSet {
  name: string
  tokens: PenpotToken[]
}

export interface PenpotTheme {
  name: string
  group: string
  description: string
  sets: string[]
}

export interface PenpotPayload {
  sets: PenpotSet[]
  themes: PenpotTheme[]
  skipped: { cssVar: string; reason: string }[]
}

export interface BuildOptions {
  tokens: SourceToken[]
  /** Value the user sees for a token in a mode (shipped value plus the chosen theme's overrides) */
  valueOf: (cssVar: string, mode: Mode) => string | undefined
  /** Component token sets to include (catalog subsets); base and semantic always go */
  components: string[]
  themeName: string
}

export const SET_ROOT = 'Token UI'
export const THEME_GROUP = 'Token UI'

const REM = 16
const VAR_ONLY = /^var\(--([\w-]+)\s*(?:,\s*([\s\S]+))?\)$/
const VAR_REF = /var\(--([\w-]+)\s*(?:,\s*([^()]*(?:\([^()]*\))*[^()]*))?\)/g

const capitalize = (s: string) => s[0].toUpperCase() + s.slice(1)

/** Names as written in CSS → catalog names: private `--c-*` copies and Tailwind's `--color-*` namespace */
const candidates = (name: string) => [name, name.replace(/^c-/, ''), name.replace(/^color-/, '')]

export function setNameOf(t: SourceToken): string {
  if (t.set === 'component') return `${SET_ROOT}/Components/${t.subset}`
  return `${SET_ROOT}/${capitalize(t.set)}`
}
export const DARK_SET = `${SET_ROOT}/Dark`

/** Penpot type for one of our token types; dimensions are refined by name */
export function penpotType(t: SourceToken): PenpotTokenType | null {
  const n = t.cssVar
  switch (t.type) {
    case 'color':
      return 'color'
    case 'number':
      return 'number'
    case 'fontWeight':
      return 'font-weight'
    case 'fontFamily':
      return 'font-family'
    case 'shadow':
      return 'shadow'
    case 'other':
      return /(^|-)(text-transform|case)$/.test(n) ? 'text-case' : null
    case 'dimension':
      if (/radius|rounded/.test(n)) return 'border-radius'
      if (/(border|ring|outline|stroke)(-[a-z]+)?-width/.test(n)) return 'stroke-width'
      if (/letter-spacing|tracking/.test(n)) return 'letter-spacing'
      if (/font-size/.test(n) || /^text-(xs|sm|base|lg|\d?xl)$/.test(n)) return 'font-size'
      if (/(^|-)(gap|px|py|pt|pb|pl|pr|ps|pe|p|mx|my|m|padding|margin|space|spacing|inset|offset)(-|$)/.test(n)) return 'spacing'
      if (/(^|-)(width|height|size|w|h|min-w|max-w|min-h|max-h)(-|$)/.test(n)) return 'sizing'
      return 'dimensions'
    default:
      return null
  }
}

/** Replaces every `var(--x)` with its value until only literals remain */
function resolveVars(value: string, mode: Mode, valueOf: BuildOptions['valueOf'], self: string, depth = 0): string | null {
  if (depth > 16) return null
  let failed = false
  const out = value.replace(VAR_REF, (_, name: string, fb?: string) => {
    const hit = candidates(name).find((n) => n !== self && valueOf(n, mode) !== undefined)
    const next = (hit && valueOf(hit, mode)) ?? fb
    if (next === undefined) {
      failed = true
      return ''
    }
    return resolveVars(next, mode, valueOf, hit ?? self, depth + 1) ?? ((failed = true), '')
  })
  return failed ? null : out
}

/** Evaluates `calc()` style arithmetic over px, rem and unitless numbers; px result */
export function evalLength(expr: string): number | null {
  const src = expr.trim().replace(/\bcalc\(/g, '(')
  const tokens = src.match(/-?(?:\d+\.?\d*|\.\d+)(?:px|rem|em|%|[a-z]+)?|[()+\-*/]/gi)
  if (!tokens || tokens.join('').replace(/\s/g, '') !== src.replace(/\s/g, '')) return null
  let i = 0
  const peek = () => tokens[i]
  const atom = (): number | null => {
    const t = tokens[i++]
    if (t === '(') {
      const v = sum()
      if (tokens[i++] !== ')') return null
      return v
    }
    if (t === '-') {
      const v = atom()
      return v === null ? null : -v
    }
    const m = t?.match(/^(-?(?:\d+\.?\d*|\.\d+))(px|rem)?$/i)
    if (!m) return null
    return parseFloat(m[1]) * (m[2]?.toLowerCase() === 'rem' ? REM : 1)
  }
  const product = (): number | null => {
    let v = atom()
    while (v !== null && (peek() === '*' || peek() === '/')) {
      const op = tokens[i++]
      const r = atom()
      if (r === null) return null
      v = op === '*' ? v * r : v / r
    }
    return v
  }
  const sum = (): number | null => {
    let v = product()
    while (v !== null && (peek() === '+' || peek() === '-')) {
      const op = tokens[i++]
      const r = product()
      if (r === null) return null
      v = op === '+' ? v + r : v - r
    }
    return v
  }
  const v = sum()
  return v !== null && i === tokens.length && Number.isFinite(v) ? v : null
}

const fmt = (n: number) => String(Number(n.toFixed(4)))

function parseShadow(css: string): PenpotShadow[] | null {
  if (css.trim() === 'none') return null
  const out: PenpotShadow[] = []
  for (const layer of splitTop(css)) {
    const parts = splitTop(layer, ' ')
    const inset = parts.includes('inset')
    const lengths: number[] = []
    const colour: string[] = []
    for (const p of parts) {
      if (p === 'inset') continue
      const n = evalLength(p)
      if (n !== null && !colour.length) lengths.push(n)
      else colour.push(p)
    }
    const color = toPenpotColor(colour.join(' ') || 'black')
    if (!color || lengths.length < 2) return null
    const [x, y, blur = 0, spread = 0] = lengths
    out.push({ offsetX: fmt(x), offsetY: fmt(y), blur: fmt(blur), spread: fmt(spread), color, inset })
  }
  return out
}

function convertLiteral(type: PenpotTokenType, css: string): PenpotValue | null {
  const v = css.trim()
  switch (type) {
    case 'color':
      return toPenpotColor(v)
    case 'number': {
      const n = evalLength(v.replace(/^(-?[\d.]+)\s*\/\s*(-?[\d.]+)$/, '($1 / $2)'))
      return n === null ? null : fmt(n)
    }
    case 'font-weight':
      return /^\d{3}$|^[a-z -]+$/i.test(v) ? v : null
    case 'font-family': {
      const families = splitTop(v).map((f) => f.replace(/^['"]|['"]$/g, '').trim()).filter(Boolean)
      return families.length ? families : null
    }
    case 'shadow':
      return parseShadow(v)
    case 'text-case':
      return ['none', 'uppercase', 'lowercase', 'capitalize'].includes(v) ? v : null
    default: {
      if (type === 'letter-spacing' && v === 'normal') return '0'
      const n = evalLength(v)
      return n === null ? null : fmt(n)
    }
  }
}

const same = (a: PenpotValue, b: PenpotValue) => JSON.stringify(a) === JSON.stringify(b)

/**
 * Turns the catalog into Penpot token sets and themes.
 * Exact `var(--x)` aliases stay references (`{x}`) so Penpot keeps the token graph; everything else is
 * resolved to a literal. Tokens whose dark value differs go into one Dark set that the Dark theme adds.
 */
export function buildPenpotPayload({ tokens, valueOf, components, themeName }: BuildOptions): PenpotPayload {
  const wanted = new Set(components)
  const included = tokens.filter((t) => t.set === 'base' || t.set === 'semantic' || (t.set === 'component' && wanted.has(t.subset)))
  const byVar = new Map(included.map((t) => [t.cssVar, t]))
  const skipped: PenpotPayload['skipped'] = []
  const memo = new Map<string, PenpotValue | null>()
  const visiting = new Set<string>()

  const convert = (t: SourceToken, mode: Mode): PenpotValue | null => {
    const key = `${t.cssVar}:${mode}`
    if (memo.has(key)) return memo.get(key)!
    const type = penpotType(t)
    const raw = valueOf(t.cssVar, mode)
    if (!type || raw === undefined || visiting.has(key)) return null
    visiting.add(key)
    let result: PenpotValue | null = null
    const alias = raw.trim().match(VAR_ONLY)
    const targetName = alias && candidates(alias[1]).find((n) => n !== t.cssVar && byVar.has(n))
    const target = targetName ? byVar.get(targetName) : undefined
    if (target && penpotType(target) && convert(target, mode) !== null) result = `{${target.cssVar}}`
    else {
      const literal = resolveVars(raw, mode, valueOf, t.cssVar)
      result = literal === null ? null : convertLiteral(type, literal)
    }
    visiting.delete(key)
    memo.set(key, result)
    return result
  }

  const sets = new Map<string, PenpotToken[]>()
  const dark: PenpotToken[] = []
  for (const t of included) {
    const type = penpotType(t)
    if (!type) {
      skipped.push({ cssVar: t.cssVar, reason: `no Penpot token type for "${t.type}"` })
      continue
    }
    const light = convert(t, 'light')
    if (light === null) {
      const raw = valueOf(t.cssVar, 'light') ?? ''
      skipped.push({ cssVar: t.cssVar, reason: raw.trim() === 'none' ? 'value is "none"' : `can't convert "${raw}"` })
      continue
    }
    const name = setNameOf(t)
    sets.set(name, [...(sets.get(name) ?? []), { name: t.cssVar, type, value: light }])
    const darkValue = convert(t, 'dark')
    if (darkValue !== null && !same(darkValue, light)) dark.push({ name: t.cssVar, type, value: darkValue })
  }

  const ordered = [...sets.entries()]
    .sort(([a], [b]) => rank(a) - rank(b) || a.localeCompare(b))
    .map(([name, list]) => ({ name, tokens: list }))
  if (dark.length) ordered.push({ name: DARK_SET, tokens: dark })

  const lightSets = ordered.filter((s) => s.name !== DARK_SET).map((s) => s.name)
  const description = `Token UI, theme "${themeName}". Synced from toui.dev.`
  return {
    sets: ordered,
    themes: [
      { name: 'Light', group: THEME_GROUP, description, sets: lightSets },
      { name: 'Dark', group: THEME_GROUP, description, sets: dark.length ? [...lightSets, DARK_SET] : lightSets },
    ],
    skipped,
  }
}

const rank = (name: string) => (name.endsWith('/Base') ? 0 : name.endsWith('/Semantic') ? 1 : 2)
