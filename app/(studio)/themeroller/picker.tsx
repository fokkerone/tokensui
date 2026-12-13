'use client'

import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { SearchIcon, Trash2Icon } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface PickerItem {
  id: string
  label: string
  hint?: string
  /** Shows a delete action in the row (needs `onDelete`) */
  deletable?: boolean
}

interface PickerProps {
  trigger: React.ReactNode
  items: PickerItem[]
  onPick: (id: string) => void
  placeholder?: string
  empty?: string
  align?: 'left' | 'right'
  triggerClassName?: string
  triggerLabel: string
  disabled?: boolean
  /** Called from a row's delete action; the list stays open */
  onDelete?: (id: string) => void
  deleteLabel?: (item: PickerItem) => string
}

/** Searchable popover list (keyboard: type, ↑/↓, Enter, Esc). */
export function Picker({
  trigger,
  items,
  onPick,
  placeholder = 'Search…',
  empty = 'Nothing found',
  align = 'left',
  triggerClassName,
  triggerLabel,
  disabled,
  onDelete,
  deleteLabel = (item) => `Delete ${item.label}`,
}: PickerProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const listId = useId()

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return q ? items.filter((i) => i.label.toLowerCase().includes(q) || i.hint?.toLowerCase().includes(q)) : items
  }, [items, query])

  useEffect(() => {
    if (!open) return
    const down = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', down)
    return () => document.removeEventListener('mousedown', down)
  }, [open])

  const close = () => {
    setOpen(false)
    setQuery('')
    setIndex(0)
  }
  const pick = (id: string) => {
    onPick(id)
    close()
  }

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        aria-label={triggerLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        disabled={disabled}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          'flex cursor-pointer items-center gap-1.5 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50',
          triggerClassName,
        )}
      >
        {trigger}
      </button>
      {open && (
        <div
          className={cn(
            'absolute top-full z-50 mt-1 w-64 overflow-hidden rounded-lg border border-(--studio-line) bg-popover text-popover-foreground shadow-lg',
            align === 'right' ? 'right-0' : 'left-0',
          )}
        >
          <div className="flex items-center gap-2 border-b border-(--studio-line) px-2.5">
            <SearchIcon className="size-3.5 text-(--studio-muted-fg)" />
            <input
              autoFocus
              role="combobox"
              aria-controls={listId}
              aria-expanded
              value={query}
              placeholder={placeholder}
              onChange={(e) => {
                setQuery(e.target.value)
                setIndex(0)
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') close()
                else if (e.key === 'ArrowDown') {
                  e.preventDefault()
                  setIndex((i) => Math.min(i + 1, filtered.length - 1))
                } else if (e.key === 'ArrowUp') {
                  e.preventDefault()
                  setIndex((i) => Math.max(i - 1, 0))
                } else if (e.key === 'Enter' && filtered[index]) pick(filtered[index].id)
              }}
              className="h-9 flex-1 bg-transparent text-xs outline-none placeholder:text-(--studio-muted-fg)"
            />
          </div>
          <ul id={listId} role="listbox" className="max-h-64 overflow-y-auto p-1">
            {filtered.length === 0 && <li className="px-2 py-3 text-center text-xs text-(--studio-muted-fg)">{empty}</li>}
            {filtered.slice(0, 200).map((item, i) => (
              <li
                key={item.id}
                role="option"
                aria-selected={i === index}
                onMouseEnter={() => setIndex(i)}
                onClick={() => pick(item.id)}
                className={cn(
                  'flex cursor-pointer items-center justify-between gap-2 rounded px-2 py-1.5 text-xs',
                  i === index && 'bg-(--studio-muted)',
                )}
              >
                <span className="truncate">{item.label}</span>
                <span className="flex shrink-0 items-center gap-1.5">
                  {item.hint && <span className="text-[10px] text-(--studio-muted-fg)">{item.hint}</span>}
                  {onDelete && item.deletable && (
                    <button
                      type="button"
                      aria-label={deleteLabel(item)}
                      title={deleteLabel(item)}
                      onClick={(e) => {
                        e.stopPropagation()
                        onDelete(item.id)
                      }}
                      className="-my-1 grid size-5 cursor-pointer place-items-center rounded text-(--studio-muted-fg) transition-colors hover:bg-destructive/10 hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <Trash2Icon className="size-3" />
                    </button>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
