import { loadTokens } from '@/lib/token-catalog'
import type { CatalogToken } from './catalog'

const SHIPPED_THEMES = ['rose', 'blue', 'green', 'orange']

/** Token catalog shared by the Themeroller and the token list */
export function loadCatalog(): CatalogToken[] {
  return loadTokens()
    .filter(
      (t) =>
        t.set === 'semantic' ||
        t.set === 'base' ||
        t.set === 'component' ||
        (t.set === 'theme' && SHIPPED_THEMES.includes(t.subset)),
    )
    .filter((t, i, all) => all.findIndex((o) => o.cssVar === t.cssVar && o.set === t.set) === i)
    .map((t) => ({
      cssVar: t.cssVar,
      type: t.type,
      value: String(t.value),
      darkValue: t.darkValue === undefined ? undefined : String(t.darkValue),
      set: t.set,
      subset: t.subset,
      path: t.path,
      part: t.part,
      context: t.context,
    }))
}
