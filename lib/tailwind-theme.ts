import type { TokenEntry } from '@/app/(studio)/tokens/types'

/** Tailwind theme namespaces, longest first so `inset-shadow` wins over `shadow` */
const NAMESPACES = [
  'inset-shadow', 'drop-shadow', 'text-shadow', 'font-weight', 'max-width', 'perspective', 'breakpoint',
  'container', 'tracking', 'leading', 'spacing', 'default', 'animate', 'radius', 'shadow', 'aspect',
  'blur', 'ease', 'font', 'text',
]

const DTCG_TYPE: Record<string, string> = {
  'inset-shadow': 'shadow',
  'drop-shadow': 'shadow',
  'text-shadow': 'shadow',
  shadow: 'shadow',
  'font-weight': 'fontWeight',
  font: 'fontFamily',
  leading: 'number',
  ease: 'cubicBezier',
  animate: 'string',
  aspect: 'string',
}

function typeOf(ns: string, name: string, value: string): string {
  if (name.endsWith('--line-height')) return 'number'
  if (ns === 'default') {
    if (/^\d+(\.\d+)?m?s$/.test(value)) return 'duration'
    if (value.startsWith('cubic-bezier')) return 'cubicBezier'
    return 'string'
  }
  return DTCG_TYPE[ns] ?? 'dimension'
}

/**
 * Tailwind's own design tokens from `tailwindcss/theme.css` (`@theme default`).
 * Colours are left out (the palette tokens define them), as are `--theme()` indirections.
 */
export function parseTailwindTheme(css: string): TokenEntry[] {
  const start = css.indexOf('@theme default')
  if (start < 0) return []
  let depth = 0
  let end = css.length
  for (let i = css.indexOf('{', start); i < css.length; i++) {
    if (css[i] === '{') depth++
    else if (css[i] === '}' && --depth === 0) {
      end = i
      break
    }
  }
  const body = css.slice(css.indexOf('{', start) + 1, end)

  const entries: TokenEntry[] = []
  for (const m of body.matchAll(/--([\w-]+)\s*:\s*([^;]+);/g)) {
    const name = m[1]
    const value = m[2].replace(/\s+/g, ' ').trim()
    const ns = NAMESPACES.find((n) => name === n || name.startsWith(`${n}-`))
    if (!ns || name.startsWith('color-') || value.includes('--theme(')) continue
    entries.push({
      cssVar: name,
      path: [ns, name.slice(ns.length + 1) || ns],
      type: typeOf(ns, name, value),
      value,
      group: 'base/tailwind',
      set: 'base',
      subset: 'tailwind',
      part: ns,
      sourceFile: 'tailwindcss/theme.css',
    })
  }
  return entries
}
