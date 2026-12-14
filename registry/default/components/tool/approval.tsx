'use client'

import * as React from 'react'
import { TerminalIcon } from 'lucide-react'
import { Button } from '@/registry/default/ui/button/base'
import { Item, ItemActions, ItemContent, ItemMedia, ItemTitle } from '@/registry/default/ui/item/base'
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

type State = 'asking' | 'running' | 'ran' | 'denied'

export default function Component() {
  const [state, setState] = React.useState<State>('asking')
  const resetRef = React.useRef<HTMLButtonElement>(null)

  React.useEffect(() => {
    if (state !== 'running') return
    const timer = setTimeout(() => setState('ran'), 1200)
    return () => clearTimeout(timer)
  }, [state])

  const answer = (approved: boolean) => {
    setState(approved ? 'running' : 'denied')
    // both buttons go away, so focus moves on to Reset
    requestAnimationFrame(() => resetRef.current?.focus())
  }

  const icon = (
    <TraceIcon>
      <TerminalIcon />
    </TraceIcon>
  )

  return (
    <div className="flex w-full max-w-md flex-col items-start gap-4">
      {state === 'asking' ? (
        // a question for the reader, not a step, so it sits outside Trace
        <Item size="sm" variant="outline" className="w-full">
          <ItemMedia variant="icon">
            <TerminalIcon aria-hidden="true" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Run rm -rf dist?</ItemTitle>
          </ItemContent>
          <ItemActions>
            <Button size="sm" variant="outline" onClick={() => answer(false)}>
              Deny
            </Button>
            <Button size="sm" onClick={() => answer(true)}>
              Approve
            </Button>
          </ItemActions>
        </Item>
      ) : (
        <Trace className="w-full">
          {state === 'running' && (
            <TraceLine status="running">
              {icon}
              <TraceTitle>Running rm -rf dist</TraceTitle>
            </TraceLine>
          )}
          {state === 'denied' && (
            <TraceLine>
              {icon}
              <TraceTitle>Denied rm -rf dist</TraceTitle>
            </TraceLine>
          )}
          {state === 'ran' && (
            <TraceCollapsible>
              <TraceCollapsibleTrigger>
                <TraceLine>
                  {icon}
                  <TraceTitle>Ran rm -rf dist</TraceTitle>
                </TraceLine>
              </TraceCollapsibleTrigger>
              <TraceCollapsibleContent>
                <TraceOutput>Removed dist (214 files)</TraceOutput>
              </TraceCollapsibleContent>
            </TraceCollapsible>
          )}
        </Trace>
      )}
      <Button ref={resetRef} size="sm" variant="ghost" disabled={state === 'asking'} onClick={() => setState('asking')}>
        Reset
      </Button>
    </div>
  )
}
