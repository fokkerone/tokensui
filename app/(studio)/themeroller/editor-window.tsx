'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { ComponentType } from 'react'
import { createPortal } from 'react-dom'
import { GripHorizontalIcon, RotateCcwIcon, XIcon } from 'lucide-react'
import {
  ColorArea,
  ColorInputs,
  HSLInputs,
  OKLCHInputs,
  RGBInputs,
  ColorPreview,
  EyeDropperButton,
  HueSlider,
  useColorState,
  type ColorFormat,
  type ColorValue,
} from 'chromakit-react'
import 'chromakit-react/chromakit.css'
import { cssColorToHex, stepValue } from './color'
import { LinkPicker } from './link-picker'
import type { TokenScope } from './catalog'

// ─── Which field currently owns the floating window ──────────────────────────

let activeId: string | null = null
const listeners = new Set<() => void>()
const emit = () => listeners.forEach((l) => l())

export const editorWindow = {
  open: (id: string) => {
    activeId = id
    emit()
  },
  close: () => {
    activeId = null
    emit()
  },
}

export function useIsEditorOpen(id: string) {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => activeId === id,
    () => false,
  )
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

const FORMATS: ColorFormat[] = ['oklch', 'hex', 'hsl', 'rgb']

/** shadcn-style `oklch(0.205 0 0)` */
export function toOklchString(c: ColorValue['oklch']) {
  const L = +c.L.toFixed(3)
  const C = +c.C.toFixed(3)
  const h = C < 0.0005 || Number.isNaN(c.h) ? 0 : +c.h.toFixed(1)
  return `oklch(${L} ${C} ${h})`
}

function HexInputs(p: { colorValue: ColorValue; onChange: (s: string) => void }) {
  return <ColorInputs {...p} format="hex" availableFormats={['hex']} />
}

const INPUTS: Record<string, ComponentType<{ colorValue: ColorValue; onChange: (s: string) => void }>> = {
  oklch: OKLCHInputs,
  hex: HexInputs,
  hsl: HSLInputs,
  rgb: RGBInputs,
}

const parseable = (v: string) => /^(#|oklch\(|rgb|hsl)/i.test(v.trim())

// ─── Window ──────────────────────────────────────────────────────────────────

interface EditorWindowProps {
  title: string
  cssVar: string
  isColor: boolean
  override: string | undefined
  fallback: string
  suggestions?: string[]
  scope?: TokenScope
  onChange: (value: string | undefined) => void
}

export function EditorWindow(props: EditorWindowProps) {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null)
  const drag = useRef<{ dx: number; dy: number } | null>(null)
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === 'Escape' && editorWindow.close()
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [])

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (!drag.current) return
      setPos({
        x: Math.max(0, Math.min(window.innerWidth - 120, e.clientX - drag.current.dx)),
        y: Math.max(0, Math.min(window.innerHeight - 40, e.clientY - drag.current.dy)),
      })
    }
    const up = () => (drag.current = null)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
  }, [])

  const style = pos
    ? { left: pos.x, top: pos.y }
    : { right: 'calc(22rem + 1.5rem)', top: '4rem' }

  return createPortal(
    <div
      ref={box}
      role="dialog"
      aria-label={`Edit ${props.cssVar}`}
      style={style}
      className="fixed z-[60] flex w-[34rem] max-w-[calc(100vw-2rem)] flex-col rounded-xl border border-(--studio-line) bg-(--studio-panel) text-card-foreground shadow-2xl"
    >
      <div
        onPointerDown={(e) => {
          const r = box.current?.getBoundingClientRect()
          if (!r) return
          drag.current = { dx: e.clientX - r.left, dy: e.clientY - r.top }
          setPos({ x: r.left, y: r.top })
        }}
        className="flex h-9 cursor-grab touch-none select-none items-center gap-2 rounded-t-xl border-b border-(--studio-line) bg-(--studio-muted)/50 px-3 active:cursor-grabbing"
      >
        <GripHorizontalIcon className="size-3.5 text-(--studio-muted-fg)" />
        <span className="min-w-0 flex-1 truncate font-mono text-xs">--{props.cssVar}</span>
        <button
          type="button"
          aria-label="Close editor"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={editorWindow.close}
          className="flex size-6 cursor-pointer items-center justify-center rounded text-(--studio-muted-fg) hover:bg-(--studio-muted) hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          <XIcon className="size-3.5" />
        </button>
      </div>
      {props.scope && <ScopeNote scope={props.scope} />}
      {props.isColor ? <ColorBody {...props} /> : <ValueBody {...props} />}
    </div>,
    document.body,
  )
}

function ScopeNote({ scope }: { scope: TokenScope }) {
  const n = scope.components.length
  const global = scope.kind === 'global'
  return (
    <div className="flex items-start gap-2 border-b border-(--studio-line) px-3 py-2 text-[11px] text-(--studio-muted-fg)">
      <span
        className={
          'mt-px shrink-0 rounded px-1.5 py-0.5 font-semibold uppercase tracking-wide ' +
          (global ? 'bg-amber-500/15 text-amber-700 dark:text-amber-400' : 'bg-primary/10 text-primary')
        }
      >
        {global ? 'Global' : 'Component'}
      </span>
      <span className="min-w-0">
        {global
          ? `Changes ${n} component${n === 1 ? '' : 's'}: ${scope.components.slice(0, 6).join(', ')}${n > 6 ? ` +${n - 6} more` : ''}.`
          : `Only affects ${scope.components[0] ?? 'this component'}.`}
      </span>
    </div>
  )
}

// ─── Colour body ─────────────────────────────────────────────────────────────

function ColorBody({ cssVar, override, fallback, onChange }: EditorWindowProps) {
  const current = override ?? fallback
  const seed = parseable(current) ? current : (cssColorToHex(current) ?? '#000000')
  const original = useRef(seed).current
  const [format, setFormat] = useState<ColorFormat>('oklch')
  const [text, setText] = useState(override ?? '')
  const emitted = useRef(override)
  const syncing = useRef(false)

  const { hsva, colorValue, updateColor, setFromString } = useColorState(seed, {
    onChange: (cv) => {
      if (syncing.current) return
      const v = toOklchString(cv.oklch)
      setText(v)
      emitted.current = v
      onChange(v)
    },
  })

  // value changed from outside (token link, reset, use default): follow it
  useEffect(() => {
    if (override === emitted.current) return
    emitted.current = override
    setText(override ?? '')
    const hex = cssColorToHex(override ?? fallback)
    if (hex) {
      syncing.current = true
      setFromString(hex)
      setTimeout(() => (syncing.current = false), 50)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [override])

  const applyString = (s: string) => {
    const cv = setFromString(s)
    if (!cv) return
    const v = toOklchString(cv.oklch)
    setText(v)
    emitted.current = v
    onChange(v)
  }
  const Inputs = INPUTS[format as keyof typeof INPUTS] ?? OKLCHInputs

  const commitText = (v: string) => {
    setText(v)
    emitted.current = v.trim() === '' ? undefined : v
    if (v.trim() === '') return onChange(undefined)
    onChange(v)
    if (parseable(v)) setFromString(v)
  }

  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 p-4">
      <div className="flex flex-col gap-3">
        <ColorArea hsva={hsva} onChange={updateColor} width={260} height={220} />
        <HueSlider hsva={hsva} onChange={updateColor} />
        <div className="flex items-center gap-2">
          <ColorPreview colorValue={colorValue} showComparison originalColor={original} size="md" />
          <EyeDropperButton
            onPick={(hex) => {
              setFromString(hex)
            }}
          />
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-3">
        <div role="tablist" aria-label="Colour format" className="flex gap-1 rounded-md bg-(--studio-muted) p-0.5">
          {FORMATS.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={format === f}
              onClick={() => setFormat(f)}
              className={`h-6 flex-1 cursor-pointer rounded text-[11px] font-medium uppercase focus-visible:ring-2 focus-visible:ring-ring ${format === f ? 'bg-(--studio-field) text-foreground shadow-sm' : 'text-(--studio-muted-fg) hover:text-foreground'}`}
            >
              {f}
            </button>
          ))}
        </div>
        <Inputs colorValue={colorValue} onChange={applyString} />
        <label className="flex flex-col gap-1 text-[11px] text-(--studio-muted-fg)">
          CSS value
          <input
            value={text}
            placeholder={fallback}
            spellCheck={false}
            onChange={(e) => commitText(e.target.value)}
            className="h-8 rounded border border-(--studio-line) bg-(--studio-field) px-2 font-mono text-xs text-foreground outline-none placeholder:text-(--studio-muted-fg)/60 focus-visible:ring-2 focus-visible:ring-ring"
          />
        </label>
        <DefaultRow fallback={fallback} active={override === undefined} onUse={() => onChange(fallback)} />
        <div className="mt-auto flex items-center gap-2">
          <LinkPicker cssVar={cssVar} onLink={onChange} />
          <ResetButton disabled={override === undefined} onClick={() => onChange(undefined)} />
        </div>
      </div>
    </div>
  )
}

// ─── Generic value body ──────────────────────────────────────────────────────

function ValueBody({ cssVar, override, fallback, suggestions, onChange }: EditorWindowProps) {
  const value = override ?? ''
  return (
    <div className="flex flex-col gap-3 p-4">
      <label className="flex flex-col gap-1 text-[11px] text-(--studio-muted-fg)">
        Value
        <input
          autoFocus
          value={value}
          placeholder={fallback}
          spellCheck={false}
          onChange={(e) => onChange(e.target.value === '' ? undefined : e.target.value)}
          onKeyDown={(e) => {
            if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return
            const next = stepValue(value || fallback, e.key === 'ArrowUp' ? 1 : -1, e.shiftKey)
            if (next) {
              e.preventDefault()
              onChange(next)
            }
          }}
          className="h-9 rounded border border-(--studio-line) bg-(--studio-field) px-2 font-mono text-sm text-foreground outline-none placeholder:text-(--studio-muted-fg)/60 focus-visible:ring-2 focus-visible:ring-ring"
        />
      </label>
      {suggestions?.length ? (
        <div className="flex flex-wrap gap-1">
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onChange(s)}
              className="cursor-pointer rounded border border-(--studio-line) px-2 py-0.5 font-mono text-[11px] hover:bg-(--studio-muted) focus-visible:ring-2 focus-visible:ring-ring"
            >
              {s}
            </button>
          ))}
        </div>
      ) : null}
      <p className="text-[11px] text-(--studio-muted-fg)">↑/↓ nudges numbers, Shift for larger steps.</p>
      <DefaultRow fallback={fallback} active={override === undefined} onUse={() => onChange(fallback)} />
      <div className="mt-auto flex items-center gap-2">
        <LinkPicker cssVar={cssVar} onLink={onChange} />
        <ResetButton disabled={override === undefined} onClick={() => onChange(undefined)} />
      </div>
    </div>
  )
}

export function DefaultRow({ fallback, active, onUse }: { fallback: string; active: boolean; onUse: () => void }) {
  return (
    <div className="flex items-center gap-2 rounded border border-dashed border-(--studio-line) px-2 py-1.5 text-[11px]">
      <span className="text-(--studio-muted-fg)">Default</span>
      <code className="min-w-0 flex-1 truncate font-mono text-foreground" title={fallback}>
        {fallback}
      </code>
      <button
        type="button"
        onClick={onUse}
        className="shrink-0 cursor-pointer rounded border border-(--studio-line) px-2 py-0.5 text-[11px] hover:bg-(--studio-muted) focus-visible:ring-2 focus-visible:ring-ring"
      >
        {active ? 'Set explicitly' : 'Use default'}
      </button>
    </div>
  )
}

function ResetButton({ disabled, onClick }: { disabled: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="inline-flex h-8 w-fit cursor-pointer items-center gap-1.5 rounded border border-(--studio-line) px-2.5 text-xs text-(--studio-muted-fg) hover:bg-(--studio-muted) hover:text-foreground disabled:pointer-events-none disabled:opacity-40 focus-visible:ring-2 focus-visible:ring-ring"
    >
      <RotateCcwIcon className="size-3" /> Reset to default
    </button>
  )
}
