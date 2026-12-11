import type { TokenSet } from '@/app/(studio)/tokens/types'

export interface CatalogToken {
  cssVar: string
  type: string
  value: string
  darkValue?: string
  set: TokenSet
  subset: string
  path?: string[]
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
  const p = t.path ?? [t.cssVar]
  return p.length > 2 ? p[1] : p.length === 2 ? p[1] : p[0]
}
