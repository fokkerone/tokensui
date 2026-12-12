import { useSyncExternalStore } from 'react'
import { family, type CatalogToken } from './catalog'

interface PartState {
  name: string | null
  part: string | null
}

let state: PartState = { name: null, part: null }
const listeners = new Set<() => void>()

export function setPart(name: string | null, part: string | null) {
  state = { name, part }
  listeners.forEach((l) => l())
}

export function usePart(name: string | null | undefined) {
  const s = useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => state,
    () => state,
  )
  return name && s.name === name ? s.part : null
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
