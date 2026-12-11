'use client'

import { useId, useMemo, useRef, useState } from 'react'
import { RotateCcwIcon, XIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { cssColorToHex, stepValue } from './color'
import type { CatalogToken } from './catalog'

interface TokenFieldProps {
  token: CatalogToken
  /** Value currently set on the edited layer (undefined = not overridden) */
  override: string | undefined
  /** Default shown as placeholder (shipped value for the active mode) */
  fallback: string
  onChange: (value: string | undefined) => void
  /** Allows removing the token from the list (theme layer) */
  onRemove?: () => void
  label?: string
  suggestions?: string[]
}

const isColor = (t: CatalogToken) => t.type === 'color'

export function TokenField({ token, override, fallback, onChange, onRemove, label, suggestions }: TokenFieldProps) {
  const id = useId()
  const listId = `${id}-list`
  const swatchRef = useRef<HTMLSpanElement>(null)
  const [pickerKey, setPickerKey] = useState(0)
  const modified = override !== undefined
  const shown = override ?? ''
  const color = isColor(token)

  const hex = useMemo(
    () => (color ? cssColorToHex(override ?? fallback) : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [color, override, fallback, pickerKey],
  )

  return (
    <div className="group/field grid grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] items-center gap-2 px-3 py-1">
      <label
        htmlFor={id}
        title={`--${token.cssVar}`}
        className="flex min-w-0 items-center gap-1.5 text-xs text-muted-foreground"
      >
        {modified && <span aria-label="modified" className="size-1.5 shrink-0 rounded-full bg-primary" />}
        <span className={cn('truncate', modified && 'text-foreground')}>{label ?? token.cssVar}</span>
      </label>

      <div className="flex min-w-0 items-center gap-1">
        {color && (
          <label className="relative size-6 shrink-0 cursor-pointer overflow-hidden rounded border border-border">
            <span
              ref={swatchRef}
              className="absolute inset-0"
              style={{ background: override ?? fallback }}
            />
            <input
              type="color"
              aria-label={`Pick colour for ${token.cssVar}`}
              value={hex ?? '#000000'}
              onChange={(e) => {
                onChange(e.target.value)
                setPickerKey((k) => k + 1)
              }}
              className="absolute inset-0 size-full cursor-pointer opacity-0"
            />
          </label>
        )}
        <input
          id={id}
          list={suggestions?.length ? listId : undefined}
          value={shown}
          placeholder={fallback}
          spellCheck={false}
          onChange={(e) => onChange(e.target.value === '' ? undefined : e.target.value)}
          onKeyDown={(e) => {
            if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return
            const next = stepValue(shown || fallback, e.key === 'ArrowUp' ? 1 : -1, e.shiftKey)
            if (next) {
              e.preventDefault()
              onChange(next)
            }
          }}
          className={cn(
            'h-7 min-w-0 flex-1 rounded border bg-background px-2 font-mono text-[11px] outline-none transition-colors placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-ring',
            modified ? 'border-primary/50' : 'border-border',
          )}
        />
        {suggestions?.length ? (
          <datalist id={listId}>
            {suggestions.map((s) => (
              <option key={s} value={s} />
            ))}
          </datalist>
        ) : null}
        <button
          type="button"
          aria-label={`Reset ${token.cssVar}`}
          title="Reset"
          disabled={!modified}
          onClick={() => onChange(undefined)}
          className="flex size-6 shrink-0 cursor-pointer items-center justify-center rounded text-muted-foreground transition-opacity hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-0 focus-visible:ring-2 focus-visible:ring-ring"
        >
          <RotateCcwIcon className="size-3" />
        </button>
        {onRemove && (
          <button
            type="button"
            aria-label={`Remove ${token.cssVar} from theme`}
            title="Remove from theme"
            onClick={onRemove}
            className="flex size-6 shrink-0 cursor-pointer items-center justify-center rounded text-muted-foreground hover:bg-destructive/10 hover:text-destructive focus-visible:ring-2 focus-visible:ring-ring"
          >
            <XIcon className="size-3" />
          </button>
        )}
      </div>
    </div>
  )
}
