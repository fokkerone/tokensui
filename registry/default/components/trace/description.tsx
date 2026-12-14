import { FilePenLineIcon, SearchIcon, TerminalIcon } from 'lucide-react'
import { Trace, TraceDescription, TraceIcon, TraceLine, TraceTitle } from '@/registry/default/ui/trace/base'

export default function Component() {
  return (
    <Trace className="w-full max-w-72">
      <TraceLine>
        <TraceIcon>
          <FilePenLineIcon />
        </TraceIcon>
        <TraceTitle>Edited apps/web/components/checkout/payment-form.tsx</TraceTitle>
        <TraceDescription dir="ltr">
          <span className="text-success-foreground-inverse">+48</span>{' '}
          <span className="text-destructive">−12</span>
        </TraceDescription>
      </TraceLine>
      <TraceLine>
        <TraceIcon>
          <TerminalIcon />
        </TraceIcon>
        <TraceTitle>Ran pnpm test</TraceTitle>
        <TraceDescription>14s</TraceDescription>
      </TraceLine>
      <TraceLine>
        <TraceIcon>
          <SearchIcon />
        </TraceIcon>
        <TraceTitle>Searched for useFormState</TraceTitle>
        <TraceDescription>8 results</TraceDescription>
      </TraceLine>
    </Trace>
  )
}
