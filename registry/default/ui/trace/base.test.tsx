import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceOutput,
  TraceTitle,
} from './base'

describe('Trace', () => {
  it('renders a plain line as text, not as a control', () => {
    render(
      <Trace data-testid="t">
        <TraceLine status="running" data-testid="l">
          <TraceIcon>i</TraceIcon>
          <TraceTitle>Running pnpm build</TraceTitle>
        </TraceLine>
      </Trace>,
    )
    expect(screen.getByTestId('t')).toHaveAttribute('data-slot', 'trace')
    const line = screen.getByTestId('l')
    expect(line.tagName).toBe('SPAN')
    expect(line).toHaveAttribute('data-status', 'running')
    expect(screen.queryByRole('button')).toBeNull()
    expect(screen.getByText('i')).toHaveAttribute('aria-hidden', 'true')
  })

  it('makes a line inside the trigger a button with aria-expanded', () => {
    render(
      <Trace>
        <TraceCollapsible>
          <TraceCollapsibleTrigger>
            <TraceLine>
              <TraceTitle>Ran node --version</TraceTitle>
            </TraceLine>
          </TraceCollapsibleTrigger>
          <TraceCollapsibleContent>
            <TraceOutput>v24.18.0</TraceOutput>
          </TraceCollapsibleContent>
        </TraceCollapsible>
      </Trace>,
    )
    const button = screen.getByRole('button', { name: 'Ran node --version' })
    expect(button).toHaveAttribute('aria-expanded', 'false')
    fireEvent.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText('v24.18.0')).toBeVisible()
  })

  it('numbers the lines of a string output and takes focus', () => {
    render(<TraceOutput lineNumbers data-testid="o">{'a\nb\nc\n'}</TraceOutput>)
    const out = screen.getByTestId('o')
    expect(out).toHaveAttribute('tabindex', '0')
    expect(out).toHaveAttribute('data-line-numbers')
    expect(out.querySelectorAll(':scope > span')).toHaveLength(3)
  })
})
