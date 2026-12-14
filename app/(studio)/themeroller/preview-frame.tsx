'use client'

import { Component, lazy, Suspense, useMemo, useState, type ComponentType, type ReactNode } from 'react'
import { EyeOffIcon, TargetIcon, XIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PREVIEWS } from '@/lib/themeroller/previews.generated'
import { useContext } from 'react'
import { CatalogContext } from './link-picker'
import { partForSlot, setPart, usePart } from './part-store'
import { removeComponent, selectComponent, setSolo, toggleHidden } from '@/lib/themeroller/store'

const cache = new Map<string, ComponentType>()
function previewComponent(name: string, id: string) {
  const key = `${name}/${id}`
  let c = cache.get(key)
  if (!c) {
    const ex = PREVIEWS[name]?.find((e) => e.id === id)
    c = ex ? lazy(async () => {
          const m = (await ex.load()) as { default?: ComponentType }
          return { default: m.default ?? (() => <span className="text-xs text-muted-foreground">No default export</span>) }
        }) : () => null
    cache.set(key, c)
  }
  return c
}

class Boundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null }
  static getDerivedStateFromError(error: Error) {
    return { error }
  }
  render() {
    if (this.state.error)
      return <p className="text-xs text-destructive">Preview failed: {this.state.error.message}</p>
    return this.props.children
  }
}

interface FrameProps {
  name: string
  selected: boolean
  solo: boolean
  hidden: boolean
}

export function PreviewFrame({ name, selected, solo, hidden }: FrameProps) {
  const examples = PREVIEWS[name] ?? []
  const [exampleId, setExampleId] = useState(examples[0]?.id)
  const index = useContext(CatalogContext)
  const part = usePart(name)
  const Preview = useMemo(() => (exampleId ? previewComponent(name, exampleId) : null), [name, exampleId])

  if (hidden || !examples.length) return null

  return (
    <section
      aria-label={`${name} preview`}
      onClick={(e) => {
        selectComponent(name)
        const tokens = index?.components.get(name) ?? []
        let el = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-slot]') ?? null
        let found: string | null = null
        while (el && !found) {
          found = partForSlot(name, el.dataset.slot ?? '', tokens)
          el = el.parentElement?.closest<HTMLElement>('[data-slot]') ?? null
        }
        setPart(name, found)
      }}
      className={cn(
        'group/frame flex min-w-0 flex-col rounded-lg border bg-background shadow-sm transition-shadow',
        selected ? 'border-primary ring-2 ring-primary/30' : 'border-border hover:shadow-md',
        solo && 'col-span-full',
      )}
    >
      <header className="flex h-8 items-center gap-1 border-b border-border/70 px-2.5 text-[11px]">
        <span className="font-medium">{name}</span>
        {examples.length > 1 && (
          <select
            aria-label={`${name} example`}
            value={exampleId}
            onClick={(e) => e.stopPropagation()}
            onChange={(e) => setExampleId(e.target.value)}
            className="ml-2 h-6 max-w-32 cursor-pointer rounded border border-transparent bg-transparent px-1 text-muted-foreground hover:border-border focus-visible:ring-2 focus-visible:ring-ring"
          >
            {examples.map((e) => (
              <option key={e.id} value={e.id}>
                {e.label}
              </option>
            ))}
          </select>
        )}
        <span className="flex-1" />
        {[
          { label: solo ? 'Show all' : 'Edit only this', icon: TargetIcon, on: () => setSolo(solo ? null : name), active: solo },
          { label: 'Hide', icon: EyeOffIcon, on: () => toggleHidden(name) },
          { label: 'Remove', icon: XIcon, on: () => removeComponent(name) },
        ].map(({ label, icon: Icon, on, active }) => (
          <button
            key={label}
            type="button"
            aria-label={`${label}: ${name}`}
            title={label}
            aria-pressed={active}
            onClick={(e) => {
              e.stopPropagation()
              on()
            }}
            className={cn(
              'flex size-6 cursor-pointer items-center justify-center rounded text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring',
              active && 'bg-primary/10 text-primary',
            )}
          >
            <Icon className="size-3.5" />
          </button>
        ))}
      </header>
      {selected && part && (
        <div className="border-b border-border/70 bg-primary/5 px-2.5 py-1 text-[11px] text-muted-foreground">
          Part: <span className="font-medium text-foreground">{part}</span>
        </div>
      )}
      <div data-roller-preview={name} className="flex min-h-24 items-center justify-center overflow-x-auto p-5">
        {Preview ? (
          <Boundary key={`${name}/${exampleId}`}>
            <Suspense fallback={<span className="text-xs text-muted-foreground">Loading…</span>}>
              <Preview />
            </Suspense>
          </Boundary>
        ) : (
          <span className="text-xs text-muted-foreground">No example for {name}</span>
        )}
      </div>
    </section>
  )
}
