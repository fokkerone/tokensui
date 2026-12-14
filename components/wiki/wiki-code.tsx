import { codeToHtml } from 'shiki'
import { CopyButton } from '@/components/copy-button'

interface WikiCodeProps {
  code: string
  language?: string
  title?: string
}

// Highlighted at build time; wiki pages are statically generated
export async function WikiCode({ code, language = 'tsx', title }: WikiCodeProps) {
  const html = await codeToHtml(code.trimEnd(), { lang: language, theme: 'github-dark' })

  return (
    <div className="relative overflow-hidden rounded-lg border bg-zinc-950">
      {title && (
        <div className="border-b border-zinc-800 px-4 py-2 font-mono text-xs text-zinc-400">{title}</div>
      )}
      <CopyButton value={code} className="absolute right-2 top-2 text-zinc-400 hover:text-zinc-50" />
      <div
        className="max-h-[480px] overflow-auto text-[13px] leading-relaxed [&_pre]:!bg-transparent [&_pre]:p-4"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  )
}
