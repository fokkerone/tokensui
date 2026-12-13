import { afterEach, describe, expect, it } from 'vitest'
import { ownElements, usedContextTokens, usedTokens } from './usage'

const NAMES = ['card', 'avatar']

function mount(css: string, html: string) {
  const style = document.createElement('style')
  style.textContent = css
  document.head.append(style)
  document.body.innerHTML = html
}

afterEach(() => {
  document.head.innerHTML = ''
  document.body.innerHTML = ''
})

describe('usedTokens', () => {
  it('counts consumption, not definitions', () => {
    mount(
      `.root { --c-card-px: var(--card-px, 1rem); --c-card-gap: var(--card-gap, 1rem) }
       .px { padding-inline: var(--c-card-px) }`,
      '<div id="c" class="root px" data-slot="card"></div>',
    )
    expect([...usedTokens([document.getElementById('c')!], 'card')]).toEqual(['card-px'])
  })

  it('counts interaction states and placeholders', () => {
    mount(
      `.a:hover { color: var(--c-card-fg-hover) }
       .a::placeholder { color: var(--c-card-placeholder) }
       .b { color: var(--c-card-other) }`,
      '<div id="c" class="a" data-slot="card"></div>',
    )
    expect([...usedTokens([document.getElementById('c')!], 'card')].sort()).toEqual(['card-fg-hover', 'card-placeholder'])
  })

  it('ignores tokens of other components and reads inline styles', () => {
    mount(`.a { width: var(--c-avatar-size-md) }`, '<div id="c" class="a" style="gap: var(--c-card-gap)"></div>')
    expect([...usedTokens([document.getElementById('c')!], 'card')]).toEqual(['card-gap'])
  })
})

describe('ownElements', () => {
  it('skips nested components', () => {
    mount(
      '',
      `<div id="card" data-slot="card"><div id="h" data-slot="card-header"><span id="t"></span>
         <span id="a" data-slot="avatar"><img id="i" data-slot="avatar-image"></span></div></div>`,
    )
    const ids = ownElements(document.getElementById('card')!, 'card', NAMES).map((e) => e.id)
    expect(ids).toEqual(['card', 'h', 't'])
  })
})

describe('usedContextTokens', () => {
  it('maps what a child consumes to the parent context token', () => {
    mount(
      `.btn { height: var(--c-button-height-xs) }`,
      `<div id="g" data-slot="input-group"><button class="btn" data-slot="button"></button>
         <span data-slot="input-group-addon"></span></div>`,
    )
    const used = usedContextTokens([document.getElementById('g')!], 'input-group', ['button'], ['input-group', 'button'])
    expect([...used]).toEqual(['input-group-button-height-xs'])
  })

  it('misses a child whose data-slot was replaced by an asChild trigger (known limit)', () => {
    mount(`.btn { height: var(--c-button-height-xs) }`, '<div id="g" data-slot="input-group"><button class="btn" data-slot="menu-trigger"></button></div>')
    const used = usedContextTokens([document.getElementById('g')!], 'input-group', ['button'], ['input-group', 'button', 'menu'])
    expect([...used]).toEqual([])
  })
})
