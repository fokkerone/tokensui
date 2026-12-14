/** One step from the preview root down to a selected element: its slot and position among same-slot siblings */
export interface PathStep {
  slot: string
  nth: number
}

export interface Selection {
  /** Component of the preview frame the element sits in, e.g. `button` */
  frame: string
  /** Component the element belongs to, e.g. `avatar` for `avatar-fallback` inside a button */
  component: string
  /** `data-slot` of the element itself */
  slot: string
  /** Nearest enclosing other component, e.g. `button` for an avatar inside a button */
  context: string | null
  /** Slots from the frame root (or popup root) down to the element, for re-finding it after a re-render */
  path: PathStep[]
  /** Set when the element sits in a popup the preview opened: its index among that frame's popups */
  popup?: number
}

/** Longest component name the slot belongs to: `input-group-addon` → `input-group`, not `input` */
export function componentForSlot(slot: string, names: readonly string[]): string | null {
  let best: string | null = null
  for (const n of names) {
    if ((slot === n || slot.startsWith(`${n}-`)) && (!best || n.length > best.length)) best = n
  }
  return best
}

const slotOf = (el: Element) => el.getAttribute('data-slot') ?? ''

/** Elements with `data-slot` from (excluding) `root` down to (including) `el`, outermost first */
export function slotChain(el: Element, root: Element): Element[] {
  const chain: Element[] = []
  for (let cur: Element | null = el.closest('[data-slot]'); cur && cur !== root && root.contains(cur); ) {
    chain.unshift(cur)
    cur = cur.parentElement?.closest('[data-slot]') ?? null
  }
  return chain
}

/** Nearest `data-slot` ancestor of `el` inside `root`, or `root` itself */
function slotParent(el: Element, root: Element): Element {
  const p = el.parentElement?.closest('[data-slot]')
  return p && p !== root && root.contains(p) ? p : root
}

/** Descendants with `data-slot` whose nearest `data-slot` ancestor is `scope` */
export function slotChildren(scope: Element, root: Element): Element[] {
  return [...scope.querySelectorAll('[data-slot]')].filter((c) => slotParent(c, root) === scope)
}

export function elementPath(el: Element, root: Element): PathStep[] {
  return slotChain(el, root).map((node) => {
    const slot = slotOf(node)
    const nth = slotChildren(slotParent(node, root), root)
      .filter((c) => slotOf(c) === slot)
      .indexOf(node)
    return { slot, nth }
  })
}

export function resolvePath(root: Element, path: readonly PathStep[]): Element | null {
  let scope: Element = root
  for (const { slot, nth } of path) {
    const next = slotChildren(scope, root).filter((c) => slotOf(c) === slot)[nth]
    if (!next) return null
    scope = next
  }
  return scope === root ? null : scope
}

/** Describe the innermost `data-slot` element at or above `target` inside a preview frame */
export function describe(
  target: Element,
  root: Element,
  frame: string,
  names: readonly string[],
): Selection | null {
  const chain = slotChain(target, root)
  const el = chain.at(-1)
  if (!el) return null
  const slot = slotOf(el)
  const component = componentForSlot(slot, names) ?? frame
  let context: string | null = null
  for (let i = chain.length - 2; i >= 0 && !context; i--) {
    const c = componentForSlot(slotOf(chain[i]), names)
    if (c && c !== component) context = c
  }
  return { frame, component, slot, context, path: elementPath(el, root) }
}
