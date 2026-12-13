'use client'

import { useContext, useEffect, useLayoutEffect, useMemo, useState, type RefObject } from 'react'
import { ChevronRightIcon, HandIcon, MousePointer2Icon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PREVIEWS } from '@/lib/themeroller/previews.generated'
import { selectComponent, useRoller } from '@/lib/themeroller/store'
import type { CatalogIndex } from './catalog'
import { CatalogContext } from './link-picker'
import { partForSlot, setSelection, setTool, useSelection, useTool, useTreeHover, type Tool } from './part-store'
import { describe, resolvePath, slotChain, slotChildren, type Selection } from './selection'
import { ownElements, usedTokens } from './usage'

/** Preview roots carry `data-roller-preview="<component>"` (see PreviewFrame) */
export const PREVIEW_ATTR = 'data-roller-preview'

/** Fixed tool colour, independent of the theme being edited (like Figma / DevTools) */
export const PICK = 'oklch(0.55 0.19 255)'

const TOOLS: { id: Tool; label: string; key: string; icon: typeof HandIcon }[] = [
  { id: 'interact', label: 'Interact', key: 'Esc', icon: HandIcon },
  { id: 'select', label: 'Select element', key: 'V', icon: MousePointer2Icon },
]

const typing = (t: EventTarget | null) =>
  t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))

export function ToolSwitch() {
  const tool = useTool()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || typing(e.target)) return
      if (e.key === 'v' || e.key === 'V') setTool('select')
      else if (e.key === 'Escape') setTool('interact')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div
      role="radiogroup"
      aria-label="Canvas tool"
      className="inline-flex items-center gap-0.5 rounded-lg border border-(--studio-line) bg-(--studio-field)/95 p-0.5 shadow-sm backdrop-blur"
    >
      {TOOLS.map(({ id, label, key, icon: Icon }) => (
        <button
          key={id}
          type="button"
          role="radio"
          aria-checked={tool === id}
          aria-label={`${label} (${key})`}
          title={`${label} (${key})`}
          onClick={() => setTool(id)}
          className={cn(
            'flex size-7 cursor-pointer items-center justify-center rounded-md text-(--studio-muted-fg) transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            tool === id && 'bg-primary/10 text-primary hover:text-primary',
          )}
        >
          <Icon className="size-4" aria-hidden />
        </button>
      ))}
    </div>
  )
}

interface Hit {
  el: Element
  sel: Selection
}

/** Find the selectable element under a pointer event inside the canvas */
export function hitTest(target: EventTarget | null, names: readonly string[]): Hit | null {
  if (!(target instanceof Element)) return null
  const root = target.closest(`[${PREVIEW_ATTR}]`)
  const frame = root?.getAttribute(PREVIEW_ATTR)
  if (!root || !frame) return null
  const sel = describe(target, root, frame, names)
  const el = target.closest('[data-slot]')
  return sel && el ? { el, sel } : null
}

/** Component names a `data-slot` can belong to: everything with tokens or a preview */
export function useSlotNames() {
  const index = useContext(CatalogContext)
  return useMemo(() => [...new Set([...(index?.componentNames ?? []), ...Object.keys(PREVIEWS)])], [index])
}

export const previewRoot = (frame: string) => document.querySelector(`[${PREVIEW_ATTR}="${CSS.escape(frame)}"]`)

/** Select `el` inside a preview: store the selection, focus its component and token part */
export function pick(el: Element, names: readonly string[], index: CatalogIndex | null) {
  const root = el.closest(`[${PREVIEW_ATTR}]`)
  const frame = root?.getAttribute(PREVIEW_ATTR)
  if (!root || !frame) return
  const sel = describe(el, root, frame, names)
  if (!sel) return
  const tokens = index?.components.get(sel.component) ?? []
  let part: string | null = null
  for (const node of slotChain(el, root).reverse()) {
    const slot = node.getAttribute('data-slot') ?? ''
    if (describe(node, root, frame, names)?.component !== sel.component) break
    part = partForSlot(sel.component, slot, tokens)
    if (part) break
  }
  selectComponent(sel.component)
  setSelection(sel, part)
}

/** Element of the current selection, re-found after re-renders */
export function useSelectedElement() {
  const sel = useSelection()
  const [el, setEl] = useState<Element | null>(null)
  useEffect(() => {
    const root = sel && previewRoot(sel.frame)
    if (!sel || !root) return setEl(null)
    const find = () => setEl(resolvePath(root, sel.path))
    find()
    const mo = new MutationObserver(find)
    mo.observe(root, { childList: true, subtree: true })
    return () => mo.disconnect()
  }, [sel])
  return el
}

export interface Usage {
  /** Public tokens of the component the scope consumes */
  used: Set<string>
  /** What was measured: the selected slot, or the whole preview */
  scope: string
}

/** Tokens of `name` used by the selected element (and its own sub-elements), else by its whole preview */
export function useUsage(name: string): Usage | null {
  const names = useSlotNames()
  const sel = useSelection()
  const el = useSelectedElement()
  const [usage, setUsage] = useState<Usage | null>(null)
  const scoped = sel?.component === name ? el : null
  useEffect(() => {
    const root = previewRoot(name)
    const scope = scoped ?? root
    if (!scope) return setUsage(null)
    let frame = 0
    const measure = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() =>
        setUsage({
          used: usedTokens(ownElements(scope, name, names), name),
          scope: scoped?.getAttribute('data-slot') ?? 'preview',
        }),
      )
    }
    measure()
    const mo = new MutationObserver(measure)
    mo.observe(scope, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'style'] })
    return () => {
      cancelAnimationFrame(frame)
      mo.disconnect()
    }
  }, [name, names, scoped])
  return usage
}

/** Neighbour for keyboard navigation: parent, first child or sibling among `data-slot` elements */
function step(el: Element, key: string): Element | null {
  const root = el.closest(`[${PREVIEW_ATTR}]`)
  if (!root) return null
  const chain = slotChain(el, root)
  const parent = chain.at(-2) ?? root
  if (key === 'ArrowUp') return chain.at(-2) ?? null
  if (key === 'ArrowDown') return slotChildren(el, root)[0] ?? null
  const sibs = slotChildren(parent, root)
  const i = sibs.indexOf(el)
  return sibs[key === 'ArrowLeft' ? i - 1 : i + 1] ?? null
}

export function selectionLabel(sel: Selection) {
  return sel.context ? `${sel.slot} · in ${sel.context}` : sel.slot
}

/** Rectangle of `el` relative to the scrolling canvas `box` */
function useRect(el: Element | null, box: RefObject<HTMLElement | null>) {
  const [rect, setRect] = useState<DOMRect | null>(null)
  useLayoutEffect(() => {
    const host = box.current
    if (!el || !host) return setRect(null)
    const update = () => {
      const a = el.getBoundingClientRect()
      const b = host.getBoundingClientRect()
      setRect(new DOMRect(a.left - b.left + host.scrollLeft, a.top - b.top + host.scrollTop, a.width, a.height))
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    host.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      ro.disconnect()
      host.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [el, box])
  return rect
}

function Outline({ rect, label, variant }: { rect: DOMRect; label: string; variant: 'hover' | 'selected' }) {
  const above = rect.top >= 18
  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute z-20 rounded-[2px]',
        variant === 'hover' ? 'outline-1 outline-dashed' : 'outline-2 outline-solid',
      )}
      style={{ left: rect.left, top: rect.top, width: rect.width, height: rect.height, outlineColor: PICK }}
    >
      <span
        className={cn(
          'absolute left-0 whitespace-nowrap rounded-sm px-1 font-mono text-[10px] leading-4 text-white shadow-sm',
          above ? '-top-[18px]' : 'top-0.5 left-0.5',
          variant === 'hover' && 'opacity-90',
        )}
        style={{ background: PICK }}
      >
        {label}
      </span>
    </div>
  )
}

/** Hover and selection outlines over the canvas; in select mode, clicks pick instead of operating the preview */
export function SelectionOverlay({ box }: { box: RefObject<HTMLElement | null> }) {
  const names = useSlotNames()
  const tool = useTool()
  const index = useContext(CatalogContext)
  const sel = useSelection()
  const selected = useSelectedElement()
  const [hover, setHover] = useState<Hit | null>(null)
  const treeHover = useTreeHover()
  const hoverEl = treeHover ?? (tool === 'select' ? (hover?.el ?? null) : null)
  const hoverRect = useRect(hoverEl, box)
  const selectedRect = useRect(selected, box)
  const focused = useRoller().workspace.selected

  // Choosing another component elsewhere (layers, picker) drops the canvas selection
  useEffect(() => {
    if (sel && focused !== sel.component) setSelection(null, null)
  }, [focused, sel])

  useEffect(() => {
    const host = box.current
    if (!host || tool !== 'select') return setHover(null)
    const move = (e: PointerEvent) => {
      const hit = hitTest(e.target, names)
      setHover((prev) => (prev?.el === hit?.el ? prev : hit))
    }
    const leave = () => setHover(null)
    // Swallow everything the preview would react to; pick on click
    const block = (e: Event) => {
      if (!(e.target instanceof Element) || !e.target.closest(`[${PREVIEW_ATTR}]`)) return
      e.preventDefault()
      e.stopPropagation()
      if (e.type !== 'click') return
      const hit = hitTest(e.target, names)
      if (!hit) return
      const target = (e as MouseEvent).altKey ? (step(hit.el, 'ArrowUp') ?? hit.el) : hit.el
      pick(target, names, index)
    }
    const kinds = ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click', 'dblclick', 'contextmenu'] as const
    host.addEventListener('pointermove', move)
    host.addEventListener('pointerleave', leave)
    kinds.forEach((k) => host.addEventListener(k, block, true))
    return () => {
      host.removeEventListener('pointermove', move)
      host.removeEventListener('pointerleave', leave)
      kinds.forEach((k) => host.removeEventListener(k, block, true))
    }
  }, [box, names, tool, index])

  useEffect(() => {
    if (tool !== 'select' || !selected) return
    const onKey = (e: KeyboardEvent) => {
      if (!e.key.startsWith('Arrow') || e.metaKey || e.ctrlKey || e.altKey || typing(e.target)) return
      const next = step(selected, e.key)
      e.preventDefault()
      if (next) pick(next, names, index)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [tool, selected, names, index])

  return (
    <>
      {sel && selectedRect && <Outline rect={selectedRect} label={selectionLabel(sel)} variant="selected" />}
      {hoverEl && hoverRect && hoverEl !== selected && (
        <Outline rect={hoverRect} label={treeHover?.getAttribute('data-slot') ?? (hover ? selectionLabel(hover.sel) : '')} variant="hover" />
      )}
    </>
  )
}

/** Clickable path from the preview root to the selected element, shown above the inspector */
export function SelectionPath() {
  const names = useSlotNames()
  const sel = useSelection()
  const index = useContext(CatalogContext)
  const el = useSelectedElement()
  if (!sel) return null
  const root = previewRoot(sel.frame)
  const chain = el && root ? slotChain(el, root) : []
  return (
    <nav aria-label="Selected element" className="px-3 pt-2">
      <ol className="flex flex-wrap items-center gap-0.5 font-mono text-[11px] text-(--studio-muted-fg)">
        {chain.map((node, i) => {
          const slot = node.getAttribute('data-slot')
          const last = i === chain.length - 1
          return (
            <li key={i} className="flex items-center gap-0.5">
              {i > 0 && <ChevronRightIcon className="size-3 opacity-60" aria-hidden />}
              <button
                type="button"
                aria-current={last ? 'true' : undefined}
                onClick={() => pick(node, names, index)}
                className={cn(
                  'cursor-pointer rounded px-1 py-0.5 hover:bg-(--studio-muted) hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  last && 'bg-(--studio-muted) font-medium text-foreground',
                )}
              >
                {slot}
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
