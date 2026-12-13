import { useSyncExternalStore } from 'react'
import { family, type CatalogToken } from './catalog'
import type { Selection } from './selection'

interface PartState {
  name: string | null
  part: string | null
  /** Element picked in the canvas; null when the part was chosen in the inspector */
  selection: Selection | null
}

export type Tool = 'interact' | 'select'

let state: PartState = { name: null, part: null, selection: null }
let tool: Tool = 'interact'
const listeners = new Set<() => void>()
const subscribe = (cb: () => void) => {
  listeners.add(cb)
  return () => listeners.delete(cb)
}
const emit = () => listeners.forEach((l) => l())

export function setPart(name: string | null, part: string | null) {
  // Choosing a part chip keeps a canvas selection of the same component
  state = { name, part, selection: state.selection?.component === name ? state.selection : null }
  emit()
}

export function setSelection(selection: Selection | null, part: string | null) {
  state = { name: selection?.component ?? null, part, selection }
  emit()
}

function useStore() {
  return useSyncExternalStore(subscribe, () => state, () => state)
}

export function usePart(name: string | null | undefined) {
  const s = useStore()
  return name && s.name === name ? s.part : null
}

export function useSelection() {
  return useStore().selection
}

export function setTool(next: Tool) {
  if (next === tool) return
  tool = next
  emit()
}

export function useTool() {
  return useSyncExternalStore(subscribe, () => tool, () => tool)
}

/** Token family of a component that best matches a `data-slot` value, e.g. `card-header` → `header` */
export function partForSlot(name: string, slot: string, tokens: CatalogToken[]): string | null {
  const rest = slot.startsWith(`${name}-`) ? slot.slice(name.length + 1) : slot === name ? '' : slot
  const declared = tokens.find((t) => t.part === rest)?.part
  if (declared) return declared
  // Slots without a declared part: best guess from the token name
  const families = [...new Set(tokens.map(family))]
  const exact = families.find((f) => f === rest)
  if (exact) return exact
  return (
    families
      .filter((f) => rest && (rest.startsWith(f) || rest.includes(f) || f.includes(rest)))
      .sort((a, b) => b.length - a.length)[0] ?? null
  )
}

// Element hovered in the layers tree; the canvas outlines it in any tool
let treeHover: Element | null = null
const hoverListeners = new Set<() => void>()

export function setTreeHover(el: Element | null) {
  if (el === treeHover) return
  treeHover = el
  hoverListeners.forEach((l) => l())
}

export function useTreeHover() {
  return useSyncExternalStore(
    (cb) => {
      hoverListeners.add(cb)
      return () => hoverListeners.delete(cb)
    },
    () => treeHover,
    () => null,
  )
}
