'use client'

import { EyeIcon, EyeOffIcon, PlusIcon, TargetIcon, XIcon } from 'lucide-react'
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
import { Picker } from './picker'

export function LayersPanel({ available }: { available: string[] }) {
  const { workspace } = useRoller()
  const { components, hidden, solo, selected } = workspace
  const rest = available.filter((n) => !components.includes(n))

  return (
    <aside aria-label="Components" className="flex h-full min-h-0 w-56 shrink-0 flex-col overflow-hidden border-r border-border bg-card">
      <div className="flex h-9 items-center justify-between border-b border-border px-3">
        <h2 className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
          Components <span className="font-normal opacity-70">{components.length}</span>
        </h2>
        <Picker
          triggerLabel="Add component to canvas"
          trigger={<PlusIcon className="size-3.5" />}
          triggerClassName="size-6 justify-center text-muted-foreground hover:bg-muted hover:text-foreground"
          items={rest.map((n) => ({ id: n, label: n }))}
          placeholder="Add component…"
          empty="All components added"
          onPick={addComponent}
        />
      </div>
      <ul className="min-h-0 flex-1 overflow-y-auto p-1">
        {components.map((name) => {
          const isHidden = hidden.includes(name)
          return (
            <li
              key={name}
              className={cn(
                'group/row flex h-7 items-center rounded text-xs',
                selected === name ? 'bg-primary/10 text-foreground' : 'hover:bg-muted',
              )}
            >
              <button
                type="button"
                aria-label={isHidden ? `Show ${name}` : `Hide ${name}`}
                onClick={() => toggleHidden(name)}
                className="flex size-7 shrink-0 cursor-pointer items-center justify-center text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
              >
                {isHidden ? <EyeOffIcon className="size-3.5" /> : <EyeIcon className="size-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => selectComponent(name)}
                className={cn(
                  'h-full min-w-0 flex-1 cursor-pointer truncate text-left focus-visible:ring-2 focus-visible:ring-ring',
                  isHidden && 'text-muted-foreground line-through',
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
                  'flex size-7 shrink-0 cursor-pointer items-center justify-center text-muted-foreground opacity-0 hover:text-foreground focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring group-hover/row:opacity-100',
                  solo === name && 'text-primary opacity-100',
                )}
              >
                <TargetIcon className="size-3.5" />
              </button>
              <button
                type="button"
                aria-label={`Remove ${name}`}
                onClick={() => removeComponent(name)}
                className="flex size-7 shrink-0 cursor-pointer items-center justify-center text-muted-foreground opacity-0 hover:text-destructive focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring group-hover/row:opacity-100"
              >
                <XIcon className="size-3.5" />
              </button>
            </li>
          )
        })}
        {components.length === 0 && (
          <li className="px-3 py-4 text-xs text-muted-foreground">Canvas is empty. Add components with +.</li>
        )}
      </ul>
      <div className="flex gap-1 border-t border-border p-2 text-[11px]">
        <button
          type="button"
          onClick={() => setComponents(available)}
          className="h-7 flex-1 cursor-pointer rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          Add all
        </button>
        <button
          type="button"
          onClick={() => setComponents([])}
          className="h-7 flex-1 cursor-pointer rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          Clear
        </button>
      </div>
    </aside>
  )
}
