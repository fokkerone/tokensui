import type * as React from 'react'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Float } from './base'

// like ui/button: sets its own slot, then spreads incoming props over it
const SlotButton = (props: React.ComponentProps<'button'>) => <button type="button" data-slot="button" {...props} />

describe('Float', () => {
  it('renders a div pinned top-end by default', () => {
    render(<Float data-testid="f">9+</Float>)
    const el = screen.getByTestId('f')
    expect(el.tagName).toBe('DIV')
    expect(el).toHaveAttribute('data-slot', 'float')
    expect(el).toHaveAttribute('data-placement', 'top-end')
    expect(el).toHaveTextContent('9+')
  })

  it('mirrors the placement in data-placement', () => {
    render(<Float data-testid="f" placement="bottom-start" />)
    expect(screen.getByTestId('f')).toHaveAttribute('data-placement', 'bottom-start')
  })

  it('renders the child element with asChild and keeps its own props', () => {
    render(
      <Float asChild placement="top-end">
        <SlotButton aria-label="Remove @shadcn" />
      </Float>,
    )
    const btn = screen.getByRole('button', { name: 'Remove @shadcn' })
    // the child keeps its slot (themes target it); Float only adds the placement
    expect(btn).toHaveAttribute('data-slot', 'button')
    expect(btn).toHaveAttribute('data-placement', 'top-end')
  })

  it('passes aria-hidden through for decorative markers', () => {
    render(<Float data-testid="f" aria-hidden="true" />)
    expect(screen.getByTestId('f')).toHaveAttribute('aria-hidden', 'true')
  })
})
