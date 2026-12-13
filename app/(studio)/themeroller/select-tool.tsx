'use client'

import { useContext, useEffect, useLayoutEffect, useMemo, useState, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { ChevronRightIcon, HandIcon, MousePointer2Icon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PREVIEWS } from '@/lib/themeroller/previews.generated'
import { selectComponent, useRoller } from '@/lib/themeroller/store'
import type { CatalogIndex } from './catalog'
import { CatalogContext } from './link-picker'
import { partForSlot, setSelection, setTool, useSelection, useTool, useTreeHover, type Tool } from './part-store'
import { describe, resolvePath, slotChain, slotChildren, type Selection } from './selection'
import { consumingRules, ownElements, usedContextTokens, usedTokens } from './usage'

/** Preview roots carry `data-roller-preview="<component>"` (see PreviewFrame) */
export const PREVIEW_ATTR = 'data-roller-preview'

/** Portaled popups (menus, select lists, tooltips) opened from a preview carry `data-roller-popup="<frame>"` */
export const POPUP_ATTR = 'data-roller-popup'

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
    // Capture, so an open menu's typeahead cannot swallow the shortcut
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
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

interface Root {
  root: Element
  frame: string
  popup?: number
}

export const previewRoot = (frame: string) => document.querySelector(`[${PREVIEW_ATTR}="${CSS.escape(frame)}"]`)

/** Open popups of a preview, in document order */
export const popupsOf = (frame: string) => [...document.querySelectorAll(`[${POPUP_ATTR}="${CSS.escape(frame)}"]`)]

/** Preview frame or popup an element lives in */
export function rootOf(el: Element): Root | null {
  const preview = el.closest(`[${PREVIEW_ATTR}]`)
  const frame = preview?.getAttribute(PREVIEW_ATTR)
  if (preview && frame) return { root: preview, frame }
  const popup = el.closest(`[${POPUP_ATTR}]`)
  const owner = popup?.getAttribute(POPUP_ATTR)
  if (popup && owner) return { root: popup, frame: owner, popup: popupsOf(owner).indexOf(popup) }
  return null
}

export const selectionRoot = (sel: Selection) =>
  sel.popup === undefined ? previewRoot(sel.frame) : (popupsOf(sel.frame)[sel.popup] ?? null)

function describeIn(el: Element, r: Root, names: readonly string[]): Selection | null {
  const sel = describe(el, r.root, r.frame, names)
  return sel && r.popup !== undefined ? { ...sel, popup: r.popup } : sel
}

/**
 * Modal popups (menus) lay a backdrop over the page and mark everything else as outside, so a click
 * in the inspector would close them. In select mode, keep the backdrop click-through and drop the
 * outside marks, so the popup stays open while its tokens are edited.
 */
function useUnblockedPopups(active: boolean) {
  useEffect(() => {
    if (!active) return
    const MARKS = ['data-base-ui-inert', 'aria-hidden']
    const unblock = () => {
      for (const el of document.body.children) {
        if (el.hasAttribute(POPUP_ATTR)) {
          for (const c of el.children) {
            if (c.hasAttribute('data-base-ui-inert') && c instanceof HTMLElement) c.style.pointerEvents = 'none'
          }
        } else if (el.querySelector(`[${PREVIEW_ATTR}]`)) {
          MARKS.forEach((m) => el.hasAttribute(m) && el.removeAttribute(m))
        }
      }
    }
    // Focus moving from the popup into the studio would close it (focus-out dismissal)
    const keepOpen = (e: FocusEvent) => {
      const from = e.target instanceof Element && e.target.closest(`[${POPUP_ATTR}]`)
      const to = e.relatedTarget instanceof Element ? e.relatedTarget : null
      if (from && to && !to.closest(`[${POPUP_ATTR}]`) && !rootOf(to)) e.stopPropagation()
    }
    window.addEventListener('focusout', keepOpen, true)
    unblock()
    const mo = new MutationObserver(unblock)
    mo.observe(document.body, { childList: true, subtree: false, attributes: true, attributeFilter: MARKS })
    // Marks are set on the app root, a direct body child; watch those too
    for (const el of document.body.children) mo.observe(el, { attributes: true, attributeFilter: MARKS })
    return () => {
      mo.disconnect()
      window.removeEventListener('focusout', keepOpen, true)
      document.querySelectorAll<HTMLElement>(`[${POPUP_ATTR}] > [data-base-ui-inert]`).forEach((c) => (c.style.pointerEvents = ''))
    }
  }, [active])
}

/** Find the selectable element under a pointer event inside a preview or one of its popups */
export function hitTest(target: EventTarget | null, names: readonly string[]): Hit | null {
  if (!(target instanceof Element)) return null
  const r = rootOf(target)
  if (!r) return null
  const sel = describeIn(target, r, names)
  const el = target.closest('[data-slot]')
  return sel && el ? { el, sel } : null
}

/**
 * Tag portals that open while the user works in a preview (menus, select lists, tooltips),
 * so they can be selected like the preview itself. Studio popups (inspector selects, pickers) stay untagged.
 */
function usePopupTagger() {
  useEffect(() => {
    let owner: string | null = null
    const track = (e: Event) => {
      if (e.target instanceof Element) owner = rootOf(e.target)?.frame ?? null
    }
    const mo = new MutationObserver((records) => {
      for (const r of records) {
        for (const n of r.addedNodes) {
          if (owner && n instanceof Element && !n.hasAttribute(POPUP_ATTR) && !n.hasAttribute('data-roller-overlay') && !n.querySelector(`[${PREVIEW_ATTR}]`)) {
            n.setAttribute(POPUP_ATTR, owner)
          }
        }
      }
    })
    mo.observe(document.body, { childList: true })
    const kinds = ['pointerover', 'pointerdown', 'focusin', 'keydown'] as const
    kinds.forEach((k) => window.addEventListener(k, track, true))
    return () => {
      mo.disconnect()
      kinds.forEach((k) => window.removeEventListener(k, track, true))
    }
  }, [])
}

/** Component names a `data-slot` can belong to: everything with tokens or a preview */
export function useSlotNames() {
  const index = useContext(CatalogContext)
  return useMemo(() => [...new Set([...(index?.componentNames ?? []), ...Object.keys(PREVIEWS)])], [index])
}

/** Select `el` inside a preview: store the selection, focus its component and token part */
export function pick(el: Element, names: readonly string[], index: CatalogIndex | null) {
  const r = rootOf(el)
  if (!r) return
  const { root, frame } = r
  const sel = describeIn(el, r, names)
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
    if (!sel) return setEl(null)
    // Popups mount and unmount as body children, so watch the body too
    const find = () => {
      const root = selectionRoot(sel)
      setEl(root && resolvePath(root, sel.path))
    }
    find()
    const mo = new MutationObserver(find)
    mo.observe(sel.popup === undefined ? (previewRoot(sel.frame) ?? document.body) : document.body, {
      childList: true,
      subtree: true,
    })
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

/** Tokens of `name` used by the selected element (and its own sub-elements), else by its whole preview and open popups */
export function useUsage(name: string): Usage | null {
  const names = useSlotNames()
  const index = useContext(CatalogContext)
  const children = useMemo(
    () => [...new Set((index?.components.get(name) ?? []).flatMap((t) => (t.context ? [t.context] : [])))],
    [index, name],
  )
  const sel = useSelection()
  const el = useSelectedElement()
  const [usage, setUsage] = useState<Usage | null>(null)
  const scoped = sel?.component === name ? el : null
  useEffect(() => {
    const root = previewRoot(name)
    if (!scoped && !root) return setUsage(null)
    let frame = 0
    const measure = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const scopes = scoped ? [scoped] : [root!, ...popupsOf(name)]
        const rules = consumingRules()
        setUsage({
          used: new Set([
            ...usedTokens(scopes.flatMap((s) => ownElements(s, name, names)), name, rules),
            ...usedContextTokens(scopes, name, children, names, rules),
          ]),
          scope: scoped?.getAttribute('data-slot') ?? 'preview',
        })
      })
    }
    measure()
    const mo = new MutationObserver(measure)
    const opts = { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'style'] }
    if (scoped) mo.observe(scoped, opts)
    else {
      mo.observe(root!, opts)
      // Popups opening and closing
      mo.observe(document.body, { childList: true })
    }
    return () => {
      cancelAnimationFrame(frame)
      mo.disconnect()
    }
  }, [name, names, children, scoped])
  return usage
}

/** Neighbour for keyboard navigation: parent, first child or sibling among `data-slot` elements */
function step(el: Element, key: string): Element | null {
  const root = rootOf(el)?.root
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

interface Rect {
  rect: DOMRect
  /** Element sits in a popup above the app: draw in the viewport, not in the canvas */
  fixed: boolean
}

/** Rectangle of `el` relative to the scrolling canvas `box`, or to the viewport for popup elements */
function useRect(el: Element | null, box: RefObject<HTMLElement | null>): Rect | null {
  const [rect, setRect] = useState<Rect | null>(null)
  useLayoutEffect(() => {
    const host = box.current
    if (!el || !host) return setRect(null)
    const fixed = !!el.closest(`[${POPUP_ATTR}]`)
    let raf = 0
    const update = () => {
      const a = el.getBoundingClientRect()
      if (fixed) return setRect({ rect: a, fixed })
      const b = host.getBoundingClientRect()
      setRect({ rect: new DOMRect(a.left - b.left + host.scrollLeft, a.top - b.top + host.scrollTop, a.width, a.height), fixed })
    }
    // Popups reposition after scrolls and their own animations
    const later = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(update)
    }
    update()
    const ro = new ResizeObserver(later)
    ro.observe(el)
    window.addEventListener('scroll', later, { capture: true, passive: true })
    window.addEventListener('resize', later)
    el.addEventListener('transitionend', later)
    el.addEventListener('animationend', later)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('scroll', later, true)
      window.removeEventListener('resize', later)
      el.removeEventListener('transitionend', later)
      el.removeEventListener('animationend', later)
    }
  }, [el, box])
  return rect
}

function Outline({ rect: { rect, fixed }, label, variant }: { rect: Rect; label: string; variant: 'hover' | 'selected' }) {
  const above = rect.top >= 18
  const box = (
    <div
      aria-hidden
      data-roller-overlay=""
      className={cn(
        'pointer-events-none rounded-[2px]',
        fixed ? 'fixed z-[2147483647]' : 'absolute z-20',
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
  return fixed ? createPortal(box, document.body) : box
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

  usePopupTagger()
  useUnblockedPopups(tool === 'select')

  useEffect(() => {
    if (tool !== 'select') return setHover(null)
    const move = (e: PointerEvent) => {
      const hit = hitTest(e.target, names)
      setHover((prev) => (prev?.el === hit?.el ? prev : hit))
    }
    const leave = () => setHover(null)
    // Swallow everything the preview and its popups would react to (window capture runs before
    // the popups' outside-press handlers, so open menus stay open); pick on click
    const block = (e: Event) => {
      if (!(e.target instanceof Element) || !rootOf(e.target)) return
      e.preventDefault()
      e.stopPropagation()
      if (e.type !== 'click') return
      const hit = hitTest(e.target, names)
      if (!hit) return
      const target = (e as MouseEvent).altKey ? (step(hit.el, 'ArrowUp') ?? hit.el) : hit.el
      pick(target, names, index)
    }
    const kinds = ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click', 'dblclick', 'contextmenu'] as const
    window.addEventListener('pointermove', move, true)
    document.documentElement.addEventListener('pointerleave', leave)
    kinds.forEach((k) => window.addEventListener(k, block, true))
    return () => {
      window.removeEventListener('pointermove', move, true)
      document.documentElement.removeEventListener('pointerleave', leave)
      kinds.forEach((k) => window.removeEventListener(k, block, true))
    }
  }, [names, tool, index])

  useEffect(() => {
    if (tool !== 'select' || !selected) return
    const onKey = (e: KeyboardEvent) => {
      if (!e.key.startsWith('Arrow') || e.metaKey || e.ctrlKey || e.altKey || typing(e.target)) return
      const next = step(selected, e.key)
      // Capture + stop, so an open menu does not move its highlight instead
      e.preventDefault()
      e.stopPropagation()
      if (next) pick(next, names, index)
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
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
  const root = selectionRoot(sel)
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
