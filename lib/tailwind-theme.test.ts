import { describe, it, expect } from 'vitest'
import { readFileSync } from 'fs'
import path from 'path'
import { parseTailwindTheme } from './tailwind-theme'

const CSS = `@theme default {
  --font-sans:
    ui-sans-serif, system-ui,
    sans-serif;
  --color-red-50: oklch(97.1% 0.013 17.38);
  --spacing: 0.25rem;
  --text-xs: 0.75rem;
  --text-xs--line-height: calc(1 / 0.75);
  --font-weight-bold: 700;
  --leading-tight: 1.25;
  --shadow-sm: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
  --ease-in: cubic-bezier(0.4, 0, 1, 1);
  --animate-spin: spin 1s linear infinite;
  --default-transition-duration: 150ms;
  --default-font-family: --theme(--font-sans, initial);
}

@keyframes spin { to { transform: rotate(360deg); } }
`

describe('parseTailwindTheme', () => {
  const tokens = parseTailwindTheme(CSS)
  const by = (name: string) => tokens.find((t) => t.cssVar === name)

  it('reads the non-colour theme variables as base tokens of group "tailwind"', () => {
    expect(by('spacing')).toMatchObject({ value: '0.25rem', type: 'dimension', set: 'base', subset: 'tailwind', part: 'spacing' })
    expect(by('text-xs')).toMatchObject({ value: '0.75rem', type: 'dimension', part: 'text' })
    expect(by('font-weight-bold')).toMatchObject({ value: '700', type: 'fontWeight', part: 'font-weight' })
    expect(by('leading-tight')).toMatchObject({ value: '1.25', type: 'number', part: 'leading' })
    expect(by('shadow-sm')?.type).toBe('shadow')
    expect(by('ease-in')?.type).toBe('cubicBezier')
    expect(by('animate-spin')?.type).toBe('string')
    expect(by('default-transition-duration')?.type).toBe('duration')
  })

  it('joins values that span several lines', () => {
    expect(by('font-sans')).toMatchObject({ value: 'ui-sans-serif, system-ui, sans-serif', type: 'fontFamily' })
  })

  it('keeps line-height companions of a text size', () => {
    expect(by('text-xs--line-height')).toMatchObject({ value: 'calc(1 / 0.75)', type: 'number', part: 'text' })
  })

  it('skips colours (they come from the palette) and --theme() indirections', () => {
    expect(by('color-red-50')).toBeUndefined()
    expect(by('default-font-family')).toBeUndefined()
  })

  it('finds every namespace of the installed Tailwind', () => {
    const real = parseTailwindTheme(readFileSync(path.join(process.cwd(), 'node_modules/tailwindcss/theme.css'), 'utf-8'))
    const groups = new Set(real.map((t) => t.part))
    for (const g of ['spacing', 'breakpoint', 'container', 'text', 'font-weight', 'tracking', 'leading', 'radius', 'shadow', 'inset-shadow', 'drop-shadow', 'blur', 'ease', 'animate'])
      expect(groups).toContain(g)
  })
})
