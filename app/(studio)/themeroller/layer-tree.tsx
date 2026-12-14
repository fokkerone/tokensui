'use client'

import { useContext, useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { BoxIcon, ChevronRightIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { CatalogContext } from './link-picker'
import { setTreeHover } from './part-store'
import { pick, previewRoot, useSelectedElement, useSlotNames } from './select-tool'
import { componentForSlot, slotChain, slotChildren } from './selection'

interface TreeNode {
  el: Element
  slot: string
  /** Component this element belongs to */
  component: string
  /** Starts a component inside another one, e.g. `avatar` inside `card` */
  nested: boolean
  depth: number
  children: TreeNode[]
}

function build(scope: Element, root: Element, parent: string, depth: number, names: readonly string[]): TreeNode[] {
  return slotChildren(scope, root).map((el) => {
    const slot = el.getAttribute('data-slot') ?? ''
    const component = componentForSlot(slot, names) ?? parent
    return {
      el,
      slot,
      component,
      nested: component !== parent,
      depth,
      children: build(el, root, component, depth + 1, names),
    }
  })
}

/** Preview root of `frame`, re-read whenever its DOM structure changes */
function useTree(frame: string) {
  const names = useSlotNames()
  const [version, setVersion] = useState(0)
  const [root, setRoot] = useState<Element | null>(null)
  useEffect(() => {
    const r = previewRoot(frame)
    setRoot(r)
    if (!r) return
    let raf = 0
    const mo = new MutationObserver(() => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => setVersion((v) => v + 1))
    })
    mo.observe(r, { childList: true, subtree: true })
    return () => {
      cancelAnimationFrame(raf)
      mo.disconnect()
    }
  }, [frame])
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const nodes = useMemo(() => (root ? build(root, root, frame, 0, names) : []), [root, frame, names, version])
  return { root, nodes }
}

/** `data-slot` elements of one preview as an expandable tree (like React DevTools) */
export function LayerTree({ frame }: { frame: string }) {
  const index = useContext(CatalogContext)
  const names = useSlotNames()
  const { root, nodes } = useTree(frame)
  const selected = useSelectedElement()
  const [open, setOpen] = useState<Set<Element>>(() => new Set())
  const [focus, setFocus] = useState<Element | null>(null)
  const list = useRef<HTMLUListElement>(null)

  // A canvas selection opens its ancestors and becomes the focused row
  useEffect(() => {
    if (!selected || !root || !root.contains(selected)) return
    const chain = slotChain(selected, root).slice(0, -1)
    setOpen((prev) => (chain.every((el) => prev.has(el)) ? prev : new Set([...prev, ...chain])))
    setFocus(selected)
  }, [selected, root])

  const visible = useMemo(() => {
    const out: TreeNode[] = []
    const walk = (ns: TreeNode[]) =>
      ns.forEach((n) => {
        out.push(n)
        if (open.has(n.el)) walk(n.children)
      })
    walk(nodes)
    return out
  }, [nodes, open])

  const current = visible.find((n) => n.el === focus) ?? visible[0]

  const toggle = (el: Element, value?: boolean) =>
    setOpen((prev) => {
      const next = new Set(prev)
      if (value ?? !next.has(el)) next.add(el)
      else next.delete(el)
      return next
    })

  const moveTo = (n: TreeNode | undefined) => {
    if (!n) return
    setFocus(n.el)
    requestAnimationFrame(() => list.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus())
  }

  const onKey = (e: KeyboardEvent) => {
    if (!current) return
    const i = visible.indexOf(current)
    if (e.key === 'ArrowDown') moveTo(visible[i + 1])
    else if (e.key === 'ArrowUp') moveTo(visible[i - 1])
    else if (e.key === 'Home') moveTo(visible[0])
    else if (e.key === 'End') moveTo(visible.at(-1))
    else if (e.key === 'ArrowRight') {
      if (current.children.length && !open.has(current.el)) toggle(current.el, true)
      else moveTo(current.children[0])
    } else if (e.key === 'ArrowLeft') {
      if (open.has(current.el)) toggle(current.el, false)
      else moveTo(visible.slice(0, i).findLast((n) => n.depth === current.depth - 1))
    } else if (e.key === 'Enter' || e.key === ' ') pick(current.el, names, index)
    else return
    e.preventDefault()
    e.stopPropagation()
  }

  if (!nodes.length) return <p className="py-1 pl-9 text-[11px] text-(--studio-muted-fg)">No elements with data-slot.</p>

  return (
    <ul
      ref={list}
      role="tree"
      aria-label={`Elements of ${frame}`}
      onKeyDown={onKey}
      onPointerLeave={() => setTreeHover(null)}
      className="pb-1"
    >
      {visible.map((n) => {
        const expanded = open.has(n.el)
        const isSelected = n.el === selected
        return (
          <li
            key={visible.indexOf(n)}
            role="treeitem"
            aria-level={n.depth + 1}
            aria-expanded={n.children.length ? expanded : undefined}
            aria-selected={isSelected}
            tabIndex={n === current ? 0 : -1}
            onFocus={() => setFocus(n.el)}
            onPointerEnter={() => setTreeHover(n.el)}
            onClick={() => pick(n.el, names, index)}
            className={cn(
              'flex h-6 cursor-pointer items-center gap-1 rounded pr-2 font-mono text-[11px] outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
              isSelected ? 'bg-primary/10 text-foreground' : 'text-(--studio-muted-fg) hover:bg-(--studio-muted) hover:text-foreground',
            )}
            style={{ paddingLeft: 20 + n.depth * 12 }}
          >
            {n.children.length ? (
              <button
                type="button"
                tabIndex={-1}
                aria-hidden
                onClick={(e) => {
                  e.stopPropagation()
                  toggle(n.el)
                }}
                className="flex size-4 shrink-0 cursor-pointer items-center justify-center rounded hover:bg-muted-foreground/15"
              >
                <ChevronRightIcon className={cn('size-3 transition-transform', expanded && 'rotate-90')} />
              </button>
            ) : (
              <span className="size-4 shrink-0" />
            )}
            {n.nested && <BoxIcon className="size-3 shrink-0 text-foreground/70" aria-label="Component" />}
            <span className={cn('truncate', n.nested && 'font-medium text-foreground')}>{n.slot}</span>
          </li>
        )
      })}
    </ul>
  )
}
