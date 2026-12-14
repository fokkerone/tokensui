import { ArrowUpRightIcon, GlobeIcon, LibraryIcon } from 'lucide-react'
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from '@/registry/default/ui/trace/base'

const sources = [
  { title: 'Install Astro', host: 'docs.astro.build', href: 'https://docs.astro.build/en/install-and-setup/' },
  { title: 'create-astro', host: 'npmjs.com', href: 'https://www.npmjs.com/package/create-astro' },
  { title: 'pnpm install', host: 'pnpm.io', href: 'https://pnpm.io/cli/install' },
]

export default function Component() {
  return (
    <Trace className="w-full max-w-sm">
      <TraceCollapsible defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <LibraryIcon />
            </TraceIcon>
            <TraceTitle>Used 3 sources</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <Trace>
            {sources.map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noreferrer" className="items-center gap-1">
                <TraceLine>
                  <TraceIcon>
                    <GlobeIcon />
                  </TraceIcon>
                  <TraceTitle>
                    {s.title} | {s.host}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </TraceTitle>
                </TraceLine>
                <ArrowUpRightIcon aria-hidden="true" className="size-4 shrink-0 rtl:-scale-x-100" />
              </a>
            ))}
          </Trace>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  )
}
