import { describe, expect, it } from 'vitest'
import { buildPenpotPayload, evalLength, penpotType, type SourceToken } from './build'
import { toPenpotColor } from './color'

describe('toPenpotColor', () => {
  it('converts oklch to hex', () => {
    expect(toPenpotColor('oklch(1 0 0)')).toBe('#ffffff')
    expect(toPenpotColor('oklch(0% 0 0)')).toBe('#000000')
    expect(toPenpotColor('oklch(0.628 0.2577 29.23)')).toBe('#ff0000')
  })
  it('keeps alpha as rgba', () => {
    expect(toPenpotColor('oklch(1 0 0 / 10%)')).toBe('rgba(255, 255, 255, 0.1)')
    expect(toPenpotColor('rgb(0 0 0 / 0.05)')).toBe('rgba(0, 0, 0, 0.05)')
  })
  it('mixes with transparent like the browser does', () => {
    expect(toPenpotColor('color-mix(in oklab, #ff0000 70%, transparent)')).toBe('rgba(255, 0, 0, 0.7)')
  })
  it('returns null for keywords it cannot resolve', () => {
    expect(toPenpotColor('currentcolor')).toBeNull()
    expect(toPenpotColor('inherit')).toBeNull()
  })
})

describe('evalLength', () => {
  it('evaluates calc over rem and px', () => {
    expect(evalLength('calc(.25rem * 9)')).toBe(36)
    expect(evalLength('calc(calc(0.25rem * 3) - 1px)')).toBe(11)
    expect(evalLength('1.5rem')).toBe(24)
  })
  it('rejects relative units', () => {
    expect(evalLength('0.05em')).toBeNull()
    expect(evalLength('50%')).toBeNull()
  })
})

describe('penpotType', () => {
  const t = (cssVar: string, type = 'dimension'): SourceToken => ({ cssVar, type, set: 'component', subset: 'x' })
  it('refines dimensions by name', () => {
    expect(penpotType(t('button-radius-md'))).toBe('border-radius')
    expect(penpotType(t('button-px-md'))).toBe('spacing')
    expect(penpotType(t('button-height-md'))).toBe('sizing')
    expect(penpotType(t('button-border-width-md'))).toBe('stroke-width')
    expect(penpotType(t('text-sm'))).toBe('font-size')
  })
  it('skips types Penpot has no token for', () => {
    expect(penpotType(t('ease-in', 'cubicBezier'))).toBeNull()
  })
})

describe('buildPenpotPayload', () => {
  const tokens: SourceToken[] = [
    { cssVar: 'gray-900', type: 'color', set: 'base', subset: 'palette' },
    { cssVar: 'gray-100', type: 'color', set: 'base', subset: 'palette' },
    { cssVar: 'spacing', type: 'dimension', set: 'base', subset: 'scale' },
    { cssVar: 'primary', type: 'color', set: 'semantic', subset: 'colors' },
    { cssVar: 'components-height-md', type: 'dimension', set: 'semantic', subset: 'scale' },
    { cssVar: 'button-height-md', type: 'dimension', set: 'component', subset: 'button' },
    { cssVar: 'button-bg', type: 'color', set: 'component', subset: 'button' },
    { cssVar: 'badge-bg', type: 'color', set: 'component', subset: 'badge' },
  ]
  const light: Record<string, string> = {
    'gray-900': 'oklch(0 0 0)',
    'gray-100': 'oklch(1 0 0)',
    spacing: '0.25rem',
    primary: 'var(--gray-900)',
    'components-height-md': 'calc(var(--spacing) * 9)',
    'button-height-md': 'var(--components-height-md)',
    'button-bg': 'var(--color-primary)',
    'badge-bg': 'var(--primary)',
  }
  const dark: Record<string, string> = { ...light, primary: 'var(--gray-100)' }
  const payload = buildPenpotPayload({
    tokens,
    valueOf: (v, mode) => (mode === 'dark' ? dark : light)[v],
    components: ['button'],
    themeName: 'Default',
  })
  const token = (set: string, name: string) => payload.sets.find((s) => s.name === set)?.tokens.find((t) => t.name === name)

  it('keeps aliases as references and resolves arithmetic', () => {
    expect(token('Token UI/Semantic', 'primary')?.value).toBe('{gray-900}')
    expect(token('Token UI/Semantic', 'components-height-md')?.value).toBe('36')
    expect(token('Token UI/Components/button', 'button-height-md')?.value).toBe('{components-height-md}')
    expect(token('Token UI/Components/button', 'button-bg')?.value).toBe('{primary}')
  })
  it('only includes the selected components', () => {
    expect(payload.sets.map((s) => s.name)).toEqual(['Token UI/Base', 'Token UI/Semantic', 'Token UI/Components/button', 'Token UI/Dark'])
  })
  it('puts differing dark values in the Dark set used by the Dark theme', () => {
    expect(payload.sets.at(-1)?.tokens).toEqual([{ name: 'primary', type: 'color', value: '{gray-100}' }])
    expect(payload.themes.find((t) => t.name === 'Dark')?.sets.at(-1)).toBe('Token UI/Dark')
    expect(payload.themes.find((t) => t.name === 'Light')?.sets).not.toContain('Token UI/Dark')
  })
})
