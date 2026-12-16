import { BotIcon, TerminalIcon } from 'lucide-react'
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceOutput,
  TraceTitle,
} from '@/registry/default/ui/trace/base'

const calls = [
  { command: 'grep -rn cacheKey scripts', output: 'scripts/optimize-images.ts:14:  const cacheKey = process.env.COMMIT_SHA' },
  {
    command: 'sed -n 13,15p scripts/optimize-images.ts',
    output:
      'const cacheDir = ".next/cache/images"\nconst cacheKey = process.env.COMMIT_SHA\nconst cached = await restoreCache(cacheDir, cacheKey)',
  },
  { command: 'ls public/images | wc -l', output: '1240' },
]

export default function Component() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4 text-sm">
      <p className="self-end rounded-2xl bg-muted px-4 py-2">Why does image optimization rerun on every deploy?</p>
      <Trace className="w-full">
        <TraceCollapsible>
          <TraceCollapsibleTrigger>
            <TraceLine>
              <TraceIcon>
                <BotIcon />
              </TraceIcon>
              <TraceTitle>Ran the research subagent</TraceTitle>
            </TraceLine>
          </TraceCollapsibleTrigger>
          <TraceCollapsibleContent className="gap-3">
            <Trace>
              {calls.map((call) => (
                <TraceCollapsible key={call.command}>
                  <TraceCollapsibleTrigger>
                    <TraceLine>
                      <TraceIcon>
                        <TerminalIcon />
                      </TraceIcon>
                      <TraceTitle>Ran {call.command}</TraceTitle>
                    </TraceLine>
                  </TraceCollapsibleTrigger>
                  <TraceCollapsibleContent>
                    <TraceOutput wrap>{call.output}</TraceOutput>
                  </TraceCollapsibleContent>
                </TraceCollapsible>
              ))}
            </Trace>
            <p>The cache is keyed on the commit SHA, so every deploy misses it and optimizes all 1,240 images again.</p>
          </TraceCollapsibleContent>
        </TraceCollapsible>
      </Trace>
      <p>
        Image optimization reruns because its cache is keyed on the commit SHA, which changes on every deploy. Key the
        cache on a hash of public/images instead, and unchanged images will be skipped.
      </p>
    </div>
  )
}
