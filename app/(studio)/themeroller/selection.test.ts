import { afterEach, describe, expect, it } from 'vitest'
import { componentForSlot, describe as describeEl, elementPath, resolvePath, slotChildren } from './selection'

const NAMES = ['avatar', 'button', 'card', 'input', 'input-group', 'menu']

afterEach(() => document.body.replaceChildren())

function mount(html: string) {
  const root = document.createElement('div')
  root.innerHTML = html
  document.body.append(root)
  return root
}

describe('componentForSlot', () => {
  it('picks the longest matching component name', () => {
    expect(componentForSlot('input-group-addon', NAMES)).toBe('input-group')
    expect(componentForSlot('input', NAMES)).toBe('input')
    expect(componentForSlot('avatar-fallback', NAMES)).toBe('avatar')
  })

  it('does not match partial words', () => {
    expect(componentForSlot('menubar-item', NAMES)).toBeNull()
    expect(componentForSlot('cards', NAMES)).toBeNull()
  })
})

describe('describe', () => {
  it('finds a part of the frame component', () => {
    const root = mount('<div data-slot="card"><div data-slot="card-header"><span id="t">Title</span></div></div>')
    expect(describeEl(root.querySelector('#t')!, root, 'card', NAMES)).toEqual({
      frame: 'card',
      component: 'card',
      slot: 'card-header',
      context: null,
      path: [
        { slot: 'card', nth: 0 },
        { slot: 'card-header', nth: 0 },
      ],
    })
  })

  it('reports a nested component with its context', () => {
    const root = mount(
      '<button data-slot="button"><span data-slot="avatar"><span data-slot="avatar-fallback" id="t">VC</span></span></button>',
    )
    const sel = describeEl(root.querySelector('#t')!, root, 'button', NAMES)
    expect(sel?.component).toBe('avatar')
    expect(sel?.context).toBe('button')
    expect(sel?.slot).toBe('avatar-fallback')
  })

  it('falls back to the frame for unknown slots and ignores elements without a slot', () => {
    const root = mount('<div data-slot="demo-wrapper"><i id="t"></i></div><b id="none"></b>')
    expect(describeEl(root.querySelector('#t')!, root, 'card', NAMES)?.component).toBe('card')
    expect(describeEl(root.querySelector('#none')!, root, 'card', NAMES)).toBeNull()
  })
})

describe('paths', () => {
  const html =
    '<div data-slot="menu"><div data-slot="menu-item">A</div><div><div data-slot="menu-item">B</div></div><div data-slot="menu-item"><span data-slot="avatar" id="t"></span></div></div>'

  it('counts siblings across wrapper elements without data-slot', () => {
    const root = mount(html)
    expect(slotChildren(root.querySelector('[data-slot=menu]')!, root)).toHaveLength(3)
  })

  it('round-trips an element through its path', () => {
    const root = mount(html)
    const el = root.querySelector('#t')!
    const path = elementPath(el, root)
    expect(path).toEqual([
      { slot: 'menu', nth: 0 },
      { slot: 'menu-item', nth: 2 },
      { slot: 'avatar', nth: 0 },
    ])
    expect(resolvePath(root, path)).toBe(el)
  })

  it('returns null when the element is gone', () => {
    const root = mount(html)
    expect(resolvePath(root, [{ slot: 'menu', nth: 0 }, { slot: 'menu-item', nth: 5 }])).toBeNull()
  })
})
