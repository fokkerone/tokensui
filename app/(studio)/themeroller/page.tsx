import { loadTokens } from '@/lib/token-catalog'
import { Themeroller } from './themeroller'
import type { CatalogToken } from './catalog'

export const metadata = { title: 'Themeroller' }

const SHIPPED_THEMES = ['rose', 'blue', 'green', 'orange']

export default function ThemerollerPage() {
  const catalog: CatalogToken[] = loadTokens()
    .filter(
      (t) =>
        t.group.startsWith('semantic/') ||
        t.group.startsWith('base/') && t.subset !== 'palette' ||
        t.set === 'component' ||
        (t.set === 'theme' && SHIPPED_THEMES.includes(t.subset)),
    )
    .map((t) => ({
      cssVar: t.cssVar,
      type: t.type,
      value: t.value,
      darkValue: t.darkValue,
      set: t.set,
      subset: t.subset,
      path: t.path,
    }))

  return <Themeroller catalog={catalog} />
}
