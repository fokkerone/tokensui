import type { Metadata } from 'next'
import { FileText } from 'lucide-react'
import { getWikiIndex } from '@/lib/wiki'
import { WikiOverview } from '@/components/wiki/wiki-overview'

const title = 'LLM Wiki – Token UI'
const description =
  'Every Token UI component with API, design tokens, docs, examples, source code and full change history, generated on every build and available as Markdown for LLMs.'

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
}

export default function WikiPage() {
  const entries = getWikiIndex()

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold">LLM Wiki</h1>
        <p className="max-w-2xl text-muted-foreground">{description}</p>
        <div className="flex flex-wrap gap-2 text-sm">
          <a href="/wiki/llms.txt" className="inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 hover:bg-accent">
            <FileText className="size-4" /> llms.txt
          </a>
          <a href="/wiki/llms-full.txt" className="inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 hover:bg-accent">
            <FileText className="size-4" /> llms-full.txt
          </a>
        </div>
      </div>

      {entries.length ? (
        <WikiOverview entries={entries} />
      ) : (
        <p className="text-sm text-muted-foreground">
          Wiki data is missing. Run <code>npm run build:wiki</code>.
        </p>
      )}
    </div>
  )
}
