import { loadCatalog } from '../themeroller/load-catalog'
import { TokenList } from './token-list'

export const metadata = { title: 'Design Tokens' }

export default function TokensPage() {
  return <TokenList catalog={loadCatalog()} />
}
