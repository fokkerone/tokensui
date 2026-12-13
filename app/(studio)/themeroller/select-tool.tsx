'use client'

import { useEffect, useLayoutEffect, useState, type RefObject } from 'react'
import { HandIcon, MousePointer2Icon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { setTool, useTool, type Tool } from './part-store'
import { describe, type Selection } from './selection'

/** Preview roots carry `data-roller-preview="<component>"` (see PreviewFrame) */
export const PREVIEW_ATTR = 'data-roller-preview'

/** Fixed tool colour, independent of the theme being edited (like Figma / DevTools) */
const PICK = 'oklch(0.55 0.19 255)'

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
      className="inline-flex items-center gap-0.5 rounded-lg border border-border bg-background/95 p-0.5 shadow-sm backdrop-blur"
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
            'flex size-7 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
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

/** Hover outline over the canvas while the select tool is active */
export function SelectionOverlay({ box, names }: { box: RefObject<HTMLElement | null>; names: readonly string[] }) {
  const tool = useTool()
  const [hover, setHover] = useState<Hit | null>(null)
  const hoverRect = useRect(hover?.el ?? null, box)

  useEffect(() => {
    const host = box.current
    if (!host || tool !== 'select') return setHover(null)
    const move = (e: PointerEvent) => {
      const hit = hitTest(e.target, names)
      setHover((prev) => (prev?.el === hit?.el ? prev : hit))
    }
    const leave = () => setHover(null)
    host.addEventListener('pointermove', move)
    host.addEventListener('pointerleave', leave)
    return () => {
      host.removeEventListener('pointermove', move)
      host.removeEventListener('pointerleave', leave)
    }
  }, [box, names, tool])

  if (tool !== 'select' || !hover || !hoverRect) return null
  return <Outline rect={hoverRect} label={selectionLabel(hover.sel)} variant="hover" />
}
