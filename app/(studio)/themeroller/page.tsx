import { Themeroller } from './themeroller'
import { loadCatalog } from './load-catalog'

export const metadata = { title: 'Themeroller' }

export default function ThemerollerPage() {
  return <Themeroller catalog={loadCatalog()} />
}
