'use client'

import { useEffect, useState } from 'react'
import { ChevronRightIcon, EyeIcon, EyeOffIcon, PlusIcon, TargetIcon, XIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  addComponent,
  removeComponent,
  selectComponent,
  setComponents,
  setSolo,
  toggleHidden,
  useRoller,
} from '@/lib/themeroller/store'
import { LayerTree } from './layer-tree'
import { useSelection } from './part-store'
import { Picker } from './picker'

export function LayersPanel({ available }: { available: string[] }) {
  const { workspace } = useRoller()
  const { components, hidden, solo, selected } = workspace
  const rest = available.filter((n) => !components.includes(n))
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set())
  const frame = useSelection()?.frame

  // A canvas selection opens the tree of its preview
  useEffect(() => {
    if (frame) setExpanded((prev) => (prev.has(frame) ? prev : new Set([...prev, frame])))
  }, [frame])

  const toggle = (name: string) =>
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(name)) next.delete(name)
      else next.add(name)
      return next
    })

  return (
    <aside aria-label="Components" className="flex h-full min-h-0 w-56 shrink-0 flex-col overflow-hidden border-r border-(--studio-line) bg-(--studio-panel)">
      <div className="flex h-9 items-center justify-between border-b border-(--studio-line) px-3">
        <h2 className="text-[11px] font-semibold uppercase tracking-wide text-(--studio-muted-fg)">
          Components <span className="font-normal opacity-70">{components.length}</span>
        </h2>
        <Picker
          triggerLabel="Add component to canvas"
          trigger={<PlusIcon className="size-3.5" />}
          triggerClassName="size-6 justify-center text-(--studio-muted-fg) hover:bg-(--studio-muted) hover:text-foreground"
          items={rest.map((n) => ({ id: n, label: n }))}
          placeholder="Add component…"
          empty="All components added"
          onPick={addComponent}
        />
      </div>
      <ul className="min-h-0 flex-1 overflow-y-auto p-1">
        {components.map((name) => {
          const isHidden = hidden.includes(name)
          const open = expanded.has(name) && !isHidden
          return (
            <li key={name}>
              <div
                className={cn(
                  'group/row flex h-7 items-center rounded text-xs',
                  selected === name ? 'bg-primary/10 text-foreground' : 'hover:bg-(--studio-muted)',
                )}
              >
                <button
                  type="button"
                  aria-label={open ? `Collapse ${name}` : `Show elements of ${name}`}
                  aria-expanded={open}
                  disabled={isHidden}
                  onClick={() => toggle(name)}
                  className="flex size-5 shrink-0 cursor-pointer items-center justify-center rounded text-(--studio-muted-fg) hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-30"
                >
                  <ChevronRightIcon className={cn('size-3 transition-transform', open && 'rotate-90')} />
                </button>
                <button
                  type="button"
                  aria-label={isHidden ? `Show ${name}` : `Hide ${name}`}
                  onClick={() => toggleHidden(name)}
                  className="flex size-7 shrink-0 cursor-pointer items-center justify-center text-(--studio-muted-fg) hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {isHidden ? <EyeOffIcon className="size-3.5" /> : <EyeIcon className="size-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => selectComponent(name)}
                  className={cn(
                    'h-full min-w-0 flex-1 cursor-pointer truncate text-left focus-visible:ring-2 focus-visible:ring-ring',
                    isHidden && 'text-(--studio-muted-fg) line-through',
                  )}
                >
                  {name}
                </button>
                <button
                  type="button"
                  aria-label={`Edit only ${name}`}
                  aria-pressed={solo === name}
                  title="Edit only this"
                  onClick={() => setSolo(solo === name ? null : name)}
                  className={cn(
                    'flex size-7 shrink-0 cursor-pointer items-center justify-center text-(--studio-muted-fg) opacity-0 hover:text-foreground focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring group-hover/row:opacity-100',
                    solo === name && 'text-primary opacity-100',
                  )}
                >
                  <TargetIcon className="size-3.5" />
                </button>
                <button
                  type="button"
                  aria-label={`Remove ${name}`}
                  onClick={() => removeComponent(name)}
                  className="flex size-7 shrink-0 cursor-pointer items-center justify-center text-(--studio-muted-fg) opacity-0 hover:text-destructive focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring group-hover/row:opacity-100"
                >
                  <XIcon className="size-3.5" />
                </button>
              </div>
              {open && <LayerTree frame={name} />}
            </li>
          )
        })}
        {components.length === 0 && (
          <li className="px-3 py-4 text-xs text-(--studio-muted-fg)">Canvas is empty. Add components with +.</li>
        )}
      </ul>
      <div className="flex gap-1 border-t border-(--studio-line) p-2 text-[11px]">
        <button
          type="button"
          onClick={() => setComponents(available)}
          className="h-7 flex-1 cursor-pointer rounded-md text-(--studio-muted-fg) hover:bg-(--studio-muted) hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          Add all
        </button>
        <button
          type="button"
          onClick={() => setComponents([])}
          className="h-7 flex-1 cursor-pointer rounded-md text-(--studio-muted-fg) hover:bg-(--studio-muted) hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          Clear
        </button>
      </div>
    </aside>
  )
}
