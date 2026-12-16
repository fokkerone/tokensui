import { patternConfig } from '@/config/pattern'
import { loadCatalog } from '../../themeroller/load-catalog'
import { PenpotSync } from './penpot-sync'

export const metadata = { title: 'Sync to Penpot' }

export default function PenpotPage() {
  const patterns = patternConfig.items.filter((p) => p.published).map((p) => p.slug)
  return <PenpotSync catalog={loadCatalog()} patterns={patterns} />
}
