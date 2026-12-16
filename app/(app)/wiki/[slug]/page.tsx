import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, BookOpen, FileText } from 'lucide-react'
import { getWikiEntry, getWikiIndex } from '@/lib/wiki'
import { WikiCode } from '@/components/wiki/wiki-code'

interface PageProps {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return getWikiIndex().map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const entry = getWikiEntry((await params).slug)
  if (!entry) return {}
  const title = `${entry.title} – LLM Wiki | Token UI`
  const description = entry.description || `API, tokens, examples, source and change history of ${entry.title}.`
  return {
    title,
    description,
    alternates: { canonical: `/wiki/${entry.slug}`, types: { 'text/markdown': `/wiki/${entry.slug}.md` } },
    openGraph: { title, description, type: 'article' },
  }
}

const SECTIONS = [
  ['api', 'API'],
  ['tokens', 'Tokens'],
  ['docs', 'Docs'],
  ['examples', 'Examples'],
  ['source', 'Source'],
  ['history', 'History'],
] as const

function Section({ id, title, count, children }: { id: string; title: string; count?: number; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 space-y-4">
      <h2 className="flex items-baseline gap-2 border-b pb-2 text-xl font-semibold">
        {title}
        {count !== undefined && <span className="text-sm font-normal text-muted-foreground">{count}</span>}
      </h2>
      {children}
    </section>
  )
}

const Empty = ({ children }: { children: React.ReactNode }) => (
  <p className="text-sm text-muted-foreground">{children}</p>
)

const tableClass = 'w-full text-sm [&_td]:border-t [&_td]:px-3 [&_td]:py-2 [&_td]:align-top [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:font-medium [&_th]:text-muted-foreground'

export default async function WikiEntryPage({ params }: PageProps) {
  const entry = getWikiEntry((await params).slug)
  if (!entry) notFound()

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_180px]">
      <article className="min-w-0 space-y-10">
        <header className="space-y-3">
          <Link href="/wiki" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="size-4" /> LLM Wiki
          </Link>
          <h1 className="text-3xl font-bold">{entry.title}</h1>
          {entry.description && <p className="text-muted-foreground">{entry.description}</p>}
          <div className="flex flex-wrap items-center gap-2 text-sm">
            {entry.libraries.map(lib => (
              <span key={lib} className="rounded-md bg-muted px-2 py-0.5 font-mono text-xs">{lib}</span>
            ))}
            {entry.lastChange && <span className="text-muted-foreground">Last change {entry.lastChange}</span>}
          </div>
          <div className="flex flex-wrap gap-2 text-sm">
            <a href={`/wiki/${entry.slug}.md`} className="inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 hover:bg-accent">
              <FileText className="size-4" /> Markdown for LLMs
            </a>
            {entry.docs.map(doc => (
              <Link key={doc.href} href={doc.href} className="inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 hover:bg-accent">
                <BookOpen className="size-4" /> Docs ({doc.library})
              </Link>
            ))}
          </div>
        </header>

        <Section id="api" title="API">
          {entry.api.exports.length > 0 && (
            <ul className="space-y-1.5 text-sm">
              {entry.api.exports.map(({ file, exports }) => (
                <li key={file}>
                  <span className="font-mono text-xs text-muted-foreground">{file}</span>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {exports.map(name => (
                      <code key={name} className="rounded bg-muted px-1.5 py-0.5 text-xs">{name}</code>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          )}
          {entry.api.variants.map(group => (
            <div key={`${group.file}-${group.name}`} className="overflow-x-auto rounded-lg border">
              <div className="border-b px-3 py-2 text-sm">
                <code>{group.name}</code> <span className="text-xs text-muted-foreground">{group.file}</span>
              </div>
              <table className={tableClass}>
                <thead><tr><th>Variant</th><th>Options</th><th>Default</th></tr></thead>
                <tbody>
                  {group.variants.map(v => (
                    <tr key={v.name}>
                      <td><code>{v.name}</code></td>
                      <td className="font-mono text-xs">{v.options.join(', ')}</td>
                      <td className="font-mono text-xs">{group.defaults[v.name] ?? '–'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
          {!entry.api.exports.length && !entry.api.variants.length && <Empty>No API information extracted.</Empty>}
        </Section>

        <Section id="tokens" title="Design Tokens" count={entry.tokens.length}>
          {entry.tokens.length ? (
            <div className="overflow-x-auto rounded-lg border">
              <table className={tableClass}>
                <thead><tr><th>Token</th><th>Value</th><th>Description</th></tr></thead>
                <tbody>
                  {entry.tokens.map(t => (
                    <tr key={t.name}>
                      <td className="font-mono text-xs">{t.name}</td>
                      <td className="font-mono text-xs">{t.value}</td>
                      <td className="text-muted-foreground">{t.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <Empty>This component has no design tokens yet.</Empty>
          )}
        </Section>

        <Section id="docs" title="Documentation" count={entry.docs.length}>
          {entry.docs.length ? (
            entry.docs.map(doc => (
              <details key={doc.file} className="rounded-lg border">
                <summary className="cursor-pointer px-4 py-2 text-sm font-medium">{doc.title}</summary>
                <pre className="whitespace-pre-wrap border-t p-4 font-sans text-sm leading-relaxed">{doc.markdown}</pre>
              </details>
            ))
          ) : (
            <Empty>No documentation page.</Empty>
          )}
        </Section>

        <Section id="examples" title="Examples" count={entry.examples.length}>
          {entry.examples.length ? (
            entry.examples.map(example => (
              <details key={example.file} className="rounded-lg border">
                <summary className="cursor-pointer px-4 py-2 text-sm">
                  <span className="font-medium">{example.name}</span>{' '}
                  <span className="text-xs text-muted-foreground">{example.library}</span>
                </summary>
                <div className="border-t p-2">
                  <WikiCode code={example.code} title={example.file} />
                </div>
              </details>
            ))
          ) : (
            <Empty>No examples.</Empty>
          )}
        </Section>

        <Section id="source" title="Source" count={entry.source.length}>
          {entry.source.map(file => (
            <WikiCode key={file.file} code={file.code} language={file.language} title={file.file} />
          ))}
        </Section>

        <Section id="history" title="Change History" count={entry.history.length}>
          {entry.history.length ? (
            <div className="overflow-x-auto rounded-lg border">
              <table className={tableClass}>
                <thead><tr><th>Date</th><th>Commit</th><th>Author</th><th>Change</th></tr></thead>
                <tbody>
                  {entry.history.map(commit => (
                    <tr key={commit.hash}>
                      <td className="whitespace-nowrap text-muted-foreground">{commit.date}</td>
                      <td className="font-mono text-xs">{commit.hash.slice(0, 8)}</td>
                      <td className="whitespace-nowrap">{commit.author}</td>
                      <td>{commit.subject}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <Empty>No recorded changes.</Empty>
          )}
        </Section>
      </article>

      <nav className="hidden lg:block">
        <ul className="sticky top-24 space-y-1.5 text-sm">
          {SECTIONS.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className="text-muted-foreground hover:text-foreground">{label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
