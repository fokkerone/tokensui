import { TokensPageClient } from './tokens-page-client'
import { TokensManager } from './tokens-manager'
import { buildTokenGraph } from '@/lib/token-graph'
import { loadTokens } from '@/lib/token-catalog'

export const metadata = { title: 'Design Tokens' }

export default function TokensPage() {
  const tokens = loadTokens()
  const tokenGraph = buildTokenGraph()

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden px-4 pb-4 pt-4 sm:px-6">
      <div className="mb-3 flex shrink-0 items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          {tokens.length} tokens across 4 sets
        </p>
        <TokensPageClient />
      </div>

      <TokensManager initialTokens={tokens} tokenGraph={tokenGraph} />
    </div>
  )
}
