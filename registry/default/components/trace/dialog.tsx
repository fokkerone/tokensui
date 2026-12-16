import { ArrowUpRightIcon, GlobeIcon } from 'lucide-react'
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/registry/default/ui/dialog/base'
import { Trace, TraceIcon, TraceLine, TraceTitle } from '@/registry/default/ui/trace/base'

const results = [
  { title: 'Caching dependencies', host: 'docs.github.com', href: 'https://docs.github.com/en/actions/using-workflows/caching-dependencies-to-speed-up-workflows' },
  { title: 'Cache keys', host: 'docs.gitlab.com', href: 'https://docs.gitlab.com/ee/ci/caching/#cache-keys' },
  { title: 'Remote caching', host: 'turbo.build', href: 'https://turbo.build/repo/docs/core-concepts/remote-caching' },
]

export default function Component() {
  return (
    <Trace className="w-full max-w-sm">
      <Dialog>
        <DialogTrigger>
          <TraceLine>
            <TraceIcon>
              <GlobeIcon />
            </TraceIcon>
            <TraceTitle>Searched the web for cache keys</TraceTitle>
          </TraceLine>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Searched the web for cache keys</DialogTitle>
            <DialogDescription>The reply used three results.</DialogDescription>
          </DialogHeader>
          <DialogBody>
            <Trace>
              {results.map((r) => (
                <a key={r.href} href={r.href} target="_blank" rel="noreferrer" className="items-center gap-1">
                  <TraceLine>
                    <TraceIcon>
                      <GlobeIcon />
                    </TraceIcon>
                    <TraceTitle>
                      {r.title} | {r.host}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </TraceTitle>
                  </TraceLine>
                  <ArrowUpRightIcon aria-hidden="true" className="size-4 shrink-0 rtl:-scale-x-100" />
                </a>
              ))}
            </Trace>
          </DialogBody>
        </DialogContent>
      </Dialog>
    </Trace>
  )
}
