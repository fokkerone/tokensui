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

type Call = { command: string; output: string; failed?: boolean }

const calls: Call[] = [
  { command: 'node --version', output: 'v24.18.0' },
  { command: 'npm --version', output: '11.6.2' },
  { command: 'pnpm --version', output: 'command not found: pnpm', failed: true },
]

function ToolCall({ call, done }: { call: Call; done: boolean }) {
  const icon = (
    <TraceIcon>
      <TerminalIcon />
    </TraceIcon>
  )

  // a running call has no output yet, so it is a plain line
  if (!done) {
    return (
      <TraceLine status="running">
        {icon}
        <TraceTitle>Running {call.command}</TraceTitle>
      </TraceLine>
    )
  }

  return (
    <TraceCollapsible defaultOpen={call.failed}>
      <TraceCollapsibleTrigger>
        <TraceLine status={call.failed ? 'error' : undefined}>
          {icon}
          <TraceTitle>
            {call.failed ? 'Failed to run' : 'Ran'} {call.command}
          </TraceTitle>
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent>
        <TraceOutput wrap>{call.output}</TraceOutput>
      </TraceCollapsibleContent>
    </TraceCollapsible>
  )
}

export default function Component() {
  // each call takes two steps: it starts, then it finishes
  const [step, setStep] = React.useState(calls.length * 2)
  const [run, setRun] = React.useState(0)

  React.useEffect(() => {
    if (step >= calls.length * 2) return
    const timer = setTimeout(() => setStep((s) => s + 1), step % 2 ? 900 : 300)
    return () => clearTimeout(timer)
  }, [step])

  const finished = step >= calls.length * 2

  return (
    <div className="flex w-full max-w-md flex-col gap-4 text-sm">
      <p className="self-end rounded-2xl bg-muted px-4 py-2">Which package managers are installed?</p>
      <Trace key={run} className="w-full">
        {calls.map((call, i) =>
          step > i * 2 ? <ToolCall key={call.command} call={call} done={step > i * 2 + 1} /> : null,
        )}
      </Trace>
      {finished && <p>Node 24 and npm 11 are installed. pnpm is not.</p>}
      <Button
        size="sm"
        variant="outline"
        className="self-start"
        disabled={!finished}
        onClick={() => {
          setRun((r) => r + 1)
          setStep(0)
        }}
      >
        Replay
      </Button>
    </div>
  )
}
