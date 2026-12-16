import { ArrowUpRightIcon, BookOpenIcon, ChevronRightIcon, FileTextIcon } from 'lucide-react'
import { Trace, TraceIcon, TraceLine, TraceTitle } from '@/registry/default/ui/trace/base'

export default function Component() {
  return (
    <Trace className="w-full max-w-sm">
      <a href="#link" className="items-center gap-1">
        <TraceLine>
          <TraceIcon>
            <FileTextIcon />
          </TraceIcon>
          <TraceTitle>Read apps/v4/lib/docs.ts</TraceTitle>
        </TraceLine>
        <ChevronRightIcon aria-hidden="true" className="size-4 shrink-0 rtl:rotate-180" />
      </a>
      <a href="https://docs.astro.build/en/install-and-setup/" target="_blank" rel="noreferrer" className="items-center gap-1">
        <TraceLine>
          <TraceIcon>
            <BookOpenIcon />
          </TraceIcon>
          <TraceTitle>
            Install Astro | docs.astro.build<span className="sr-only"> (opens in a new tab)</span>
          </TraceTitle>
        </TraceLine>
        <ArrowUpRightIcon aria-hidden="true" className="size-4 shrink-0 rtl:-scale-x-100" />
      </a>
    </Trace>
  )
}
