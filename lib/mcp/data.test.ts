// @vitest-environment node
import { describe, expect, it } from 'vitest'
import {
  findComponent,
  getComponent,
  getComponentTokens,
  getDesignSystem,
  getTheme,
  loadIndex,
  normalizeName,
  searchDocs,
  searchTokens,
} from './data'

const index = loadIndex()

describe('mcp data', () => {
  it('normalizes registry names', () => {
    expect(normalizeName('@toui/sidebar-base')).toBe('sidebar')
    expect(normalizeName('Input Group')).toBe('input-group')
    expect(findComponent(index, 'Button')?.slug).toBe('button')
  })

  it('suggests close names', () => {
    expect(getComponent(index, 'buton')).toContain('Did you mean: button')
  })

  it('parses tokens by the grammar', () => {
    const button = findComponent(index, 'button')!
    const t = button.tokens.find(x => x.name === '--button-outline-bg-hover')!
    expect(t).toMatchObject({ variant: 'outline', property: 'bg', states: ['hover'], private: '--c-button-outline-bg-hover' })
    expect(button.tokens.find(x => x.name === '--button-height-md')).toMatchObject({ property: 'height', size: 'md' })
    expect(index.components.every(c => c.tokens.every(x => x.inGrammar))).toBe(true)
  })

  it('filters component tokens', () => {
    const out = getComponentTokens(index, 'sidebar', { variant: 'primary' })
    expect(out).toContain('--sidebar-menu-button-primary-bg-hover')
    expect(out).not.toContain('--sidebar-menu-button-outline-bg')
  })

  it('finds tokens across components', () => {
    expect(searchTokens(index, { property: 'ring', state: 'focus' })).toContain('--autocomplete-input-ring-focus')
  })

  it('serves design system, themes and docs', () => {
    expect(getDesignSystem(index)).toContain('--{comp}[-{part}][-{variant}]-{property}')
    expect(getDesignSystem(index, 'colors')).toContain('--primary')
    expect(getTheme(index, 'orange')).toContain("[data-slot='card']")
    expect(getTheme(index, 'nope')).toContain('Themes: default')
    expect(searchDocs(index, 'dark mode')).toContain('https://toui.dev/docs/dark-mode')
  })
})
