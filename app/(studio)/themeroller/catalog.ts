import type { TokenSet } from '@/app/(studio)/tokens/types'

export interface CatalogToken {
  cssVar: string
  type: string
  value: string
  darkValue?: string
  set: TokenSet
  subset: string
  path?: string[]
  /** Part from the component JSON's `$parts` (card-header-px → header) */
  part?: string
  /** Child this token is passed to via `$contexts` (input-group-button-height-xs → button) */
  context?: string
}

export interface CatalogIndex {
  all: CatalogToken[]
  byVar: Map<string, CatalogToken>
  /** semantic + base tokens (standard layer) */
  standard: CatalogToken[]
  /** component name (file) → tokens */
  components: Map<string, CatalogToken[]>
  componentNames: string[]
  shipped: Map<string, CatalogToken[]>
}

export function indexCatalog(all: CatalogToken[]): CatalogIndex {
  const byVar = new Map<string, CatalogToken>()
  const components = new Map<string, CatalogToken[]>()
  const shipped = new Map<string, CatalogToken[]>()
  const standard: CatalogToken[] = []
  for (const t of all) {
    if (t.set === 'component') {
      byVar.set(t.cssVar, t)
      components.set(t.subset, [...(components.get(t.subset) ?? []), t])
    } else if (t.set === 'theme') {
      shipped.set(t.subset, [...(shipped.get(t.subset) ?? []), t])
    } else {
      byVar.set(t.cssVar, t)
      standard.push(t)
    }
  }
  return { all, byVar, standard, components, componentNames: [...components.keys()].sort(), shipped }
}

export const GROUP_LABEL = (t: CatalogToken) => t.subset

/** Token "family" within a component: button-height-md → height */
export function family(t: CatalogToken): string {
  if (t.context) return `${t.context} in ${t.subset}`
  if (t.part) return t.part
  const p = t.path ?? [t.cssVar]
  return p.length > 2 ? p[1] : p.length === 2 ? p[1] : p[0]
}

export interface TokenScope {
  kind: 'component' | 'global'
  /** Components whose tokens depend on this token (directly or via other tokens) */
  components: string[]
}

const VAR_REF = /var\(--([\w-]+)/g
const dependentsCache = new WeakMap<CatalogIndex, Map<string, Set<string>>>()

function dependentsOf(index: CatalogIndex): Map<string, Set<string>> {
  const cached = dependentsCache.get(index)
  if (cached) return cached
  const map = new Map<string, Set<string>>()
  for (const [name, tokens] of index.components) {
    const seen = new Set<string>()
    const queue = [...tokens]
    while (queue.length) {
      const t = queue.pop()!
      if (seen.has(t.cssVar)) continue
      seen.add(t.cssVar)
      for (const v of [t.value, t.darkValue]) {
        for (const m of String(v ?? '').matchAll(VAR_REF)) {
          const ref = index.byVar.get(m[1])
          if (ref) queue.push(ref)
        }
      }
    }
    for (const v of seen) map.set(v, (map.get(v) ?? new Set()).add(name))
  }
  dependentsCache.set(index, map)
  return map
}

/** "Component": only one component is affected. "Global": shared by several components. */
export function scopeOf(index: CatalogIndex, cssVar: string): TokenScope {
  const components = [...(dependentsOf(index).get(cssVar) ?? [])].sort()
  const token = index.byVar.get(cssVar)
  const kind = token?.set === 'component' && components.length <= 1 ? 'component' : components.length > 1 ? 'global' : token?.set === 'component' ? 'component' : 'global'
  return { kind, components }
}
