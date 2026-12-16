'use client'

import * as React from 'react'
import { TerminalIcon } from 'lucide-react'
import { Button } from '@/registry/default/ui/button/base'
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

export default function Component() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex w-full max-w-sm flex-col items-start gap-4">
      <Trace className="w-full">
        <TraceCollapsible defaultOpen>
          <TraceCollapsibleTrigger>
            <TraceLine>
              <TraceIcon>
                <TerminalIcon />
              </TraceIcon>
              <TraceTitle>Ran node --version</TraceTitle>
            </TraceLine>
          </TraceCollapsibleTrigger>
          <TraceCollapsibleContent>
            <TraceOutput>v24.18.0</TraceOutput>
          </TraceCollapsibleContent>
        </TraceCollapsible>
        <TraceCollapsible open={open} onOpenChange={setOpen}>
          <TraceCollapsibleTrigger>
            <TraceLine>
              <TraceIcon>
                <TerminalIcon />
              </TraceIcon>
              <TraceTitle>Ran pnpm --version</TraceTitle>
            </TraceLine>
          </TraceCollapsibleTrigger>
          <TraceCollapsibleContent>
            <TraceOutput>10.18.0</TraceOutput>
          </TraceCollapsibleContent>
        </TraceCollapsible>
      </Trace>
      <Button size="sm" variant="outline" onClick={() => setOpen((o) => !o)}>
        {open ? 'Hide' : 'Show'} the pnpm output
      </Button>
    </div>
  )
}
