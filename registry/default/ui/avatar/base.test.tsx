import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Avatar, AvatarBadge } from './base'

describe('AvatarBadge', () => {
  it('is a Float pinned bottom-end by default', () => {
    render(
      <Avatar>
        <AvatarBadge data-testid="b" />
      </Avatar>,
    )
    const b = screen.getByTestId('b')
    expect(b).toHaveAttribute('data-slot', 'avatar-badge')
    expect(b).toHaveAttribute('data-placement', 'bottom-end')
  })

  it('takes any Float placement', () => {
    render(<AvatarBadge data-testid="b" placement="top-end" />)
    expect(screen.getByTestId('b')).toHaveAttribute('data-placement', 'top-end')
  })

  it('still understands the old position prop', () => {
    render(<AvatarBadge data-testid="b" position="topLeft" />)
    expect(screen.getByTestId('b')).toHaveAttribute('data-placement', 'top-start')
  })
})
