import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { DTCG_TYPES, GroupIcon, TokenTypeIcon, typeMeta } from './type-icon'

const PRIMITIVE = ['color', 'dimension', 'fontFamily', 'fontWeight', 'duration', 'cubicBezier', 'number']
const COMPOSITE = ['strokeStyle', 'border', 'transition', 'shadow', 'gradient', 'typography']

describe('typeMeta', () => {
  it('covers every DTCG 2025.10 type with its kind', () => {
    expect(DTCG_TYPES.filter((t) => typeMeta(t).kind === 'primitive')).toEqual(PRIMITIVE)
    expect(DTCG_TYPES.filter((t) => typeMeta(t).kind === 'composite')).toEqual(COMPOSITE)
  })

  it('gives every DTCG type its own icon', () => {
    const icons = DTCG_TYPES.map((t) => typeMeta(t).icon)
    expect(new Set(icons).size).toBe(DTCG_TYPES.length)
  })

  it('marks non-standard types used in this repo as custom', () => {
    expect(typeMeta('string').kind).toBe('custom')
    expect(typeMeta('other').kind).toBe('custom')
  })

  it('falls back for unknown types', () => {
    expect(typeMeta('banana')).toMatchObject({ kind: 'custom', label: 'banana' })
  })
})

describe('TokenTypeIcon', () => {
  it('renders an accessible icon named after the type', () => {
    render(<TokenTypeIcon type="cubicBezier" />)
    expect(screen.getByRole('img', { name: 'Cubic Bézier (primitive)' })).toBeInTheDocument()
  })

  it('names composite types as such', () => {
    render(<TokenTypeIcon type="shadow" />)
    expect(screen.getByRole('img', { name: 'Shadow (composite)' })).toBeInTheDocument()
  })
})

describe('GroupIcon', () => {
  it('distinguishes groups from subgroups', () => {
    render(
      <>
        <GroupIcon />
        <GroupIcon nested />
      </>,
    )
    expect(screen.getByRole('img', { name: 'Group' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Subgroup' })).toBeInTheDocument()
  })
})
