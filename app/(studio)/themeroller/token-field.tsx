'use client'

import { useContext, useId, useMemo } from 'react'
import { ArrowDownToLineIcon, Maximize2Icon, RotateCcwIcon, XIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { stepValue } from './color'
import { EditorWindow, editorWindow, useIsEditorOpen } from './editor-window'
import { scopeOf, type CatalogToken } from './catalog'
import { CatalogContext } from './link-picker'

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
  /** Only the value controls, no label column (table cells); `label` becomes the accessible name */
  bare?: boolean
  /** Resolved colour for the swatch, when the value is an alias the page can't resolve for this mode */
  swatch?: string
}

const isColor = (t: CatalogToken) => t.type === 'color'

export function TokenField({ token, override, fallback, onChange, onRemove, label, suggestions, bare, swatch }: TokenFieldProps) {
  const id = useId()
  const listId = `${id}-list`
  const modified = override !== undefined
  const shown = override ?? ''
  const color = isColor(token)
  const open = useIsEditorOpen(id)
  const index = useContext(CatalogContext)
  const scope = useMemo(() => (index ? scopeOf(index, token.cssVar) : undefined), [index, token.cssVar])

  return (
    <div className={cn('group/field', bare ? 'flex w-full min-w-0 items-center' : 'grid grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] items-center gap-2 px-3 py-1')}>
      {!bare && (
      <label
        htmlFor={id}
        title={`--${token.cssVar}`}
        className="flex min-w-0 items-center gap-1.5 text-xs text-(--studio-muted-fg)"
      >
        {scope?.kind === 'global' && scope.components.length > 1 && (
          <span title={`Global: affects ${scope.components.length} components`} className="shrink-0 rounded bg-amber-500/15 px-1 text-[9px] font-semibold uppercase text-amber-700 dark:text-amber-400">
            {scope.components.length}
          </span>
        )}
        {modified && <span aria-label="modified" className="size-1.5 shrink-0 rounded-full bg-primary" />}
        <span className={cn('truncate', modified && 'text-foreground')}>{label ?? token.cssVar}</span>
      </label>
      )}

      <div className="flex min-w-0 items-center gap-1">
        {color && (
          <button
            type="button"
            aria-label={`Edit colour ${token.cssVar}`}
            title="Open colour editor"
            onClick={() => editorWindow.open(id)}
            className="relative size-6 shrink-0 cursor-pointer overflow-hidden rounded border border-(--studio-line) focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="absolute inset-0" style={{ background: swatch ?? override ?? fallback }} />
          </button>
        )}
        <input
          id={id}
          aria-label={bare ? (label ?? token.cssVar) : undefined}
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
            'h-7 min-w-0 flex-1 rounded border bg-(--studio-field) px-2 font-mono text-[11px] outline-none transition-colors placeholder:text-(--studio-muted-fg)/60 focus-visible:ring-2 focus-visible:ring-ring',
            modified ? 'border-primary/50' : 'border-(--studio-line)',
          )}
        />
        {suggestions?.length ? (
          <datalist id={listId}>
            {suggestions.map((s) => (
              <option key={s} value={s} />
            ))}
          </datalist>
        ) : null}
        {!color && (
          <button
            type="button"
            aria-label={`Open editor for ${token.cssVar}`}
            title="Open editor"
            onClick={() => editorWindow.open(id)}
            className="flex size-6 shrink-0 cursor-pointer items-center justify-center rounded text-(--studio-muted-fg) hover:bg-(--studio-muted) hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Maximize2Icon className="size-3" />
          </button>
        )}
        {!modified && (
          <button
            type="button"
            aria-label={`Use default value of ${token.cssVar}`}
            title={`Use default: ${fallback}`}
            onClick={() => onChange(fallback)}
            className="flex size-6 shrink-0 cursor-pointer items-center justify-center rounded text-(--studio-muted-fg) opacity-0 transition-opacity hover:bg-(--studio-muted) hover:text-foreground focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring group-hover/field:opacity-100"
          >
            <ArrowDownToLineIcon className="size-3" />
          </button>
        )}
        <button
          type="button"
          aria-label={`Reset ${token.cssVar}`}
          title="Reset"
          disabled={!modified}
          onClick={() => onChange(undefined)}
          className="flex size-6 shrink-0 cursor-pointer items-center justify-center rounded text-(--studio-muted-fg) transition-opacity hover:bg-(--studio-muted) hover:text-foreground disabled:hidden focus-visible:ring-2 focus-visible:ring-ring"
        >
          <RotateCcwIcon className="size-3" />
        </button>
        {onRemove && (
          <button
            type="button"
            aria-label={`Remove ${token.cssVar} from theme`}
            title="Remove from theme"
            onClick={onRemove}
            className="flex size-6 shrink-0 cursor-pointer items-center justify-center rounded text-(--studio-muted-fg) hover:bg-destructive/10 hover:text-destructive focus-visible:ring-2 focus-visible:ring-ring"
          >
            <XIcon className="size-3" />
          </button>
        )}
      </div>
      {open && (
        <EditorWindow
          title={label ?? token.cssVar}
          cssVar={token.cssVar}
          isColor={color}
          override={override}
          fallback={fallback}
          suggestions={suggestions}
          scope={scope}
          onChange={onChange}
        />
      )}
    </div>
  )
}
