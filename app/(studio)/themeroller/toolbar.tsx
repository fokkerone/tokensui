'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  CopyIcon,
  DownloadIcon,
  GlobeIcon,
  HardDriveIcon,
  MonitorIcon,
  PlusIcon,
  Redo2Icon,
  RotateCcwIcon,
  SmartphoneIcon,
  TabletIcon,
  Trash2Icon,
  Undo2Icon,
  UploadIcon,
  ClockIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { exportCss, exportThemeJson, importThemeJson } from '@/lib/themeroller/css'
import {
  addTheme,
  createTheme,
  deleteTheme,
  duplicateTheme,
  getState,
  redo,
  renameTheme,
  resetAll,
  setActiveTheme,
  setPersistMode,
  undo,
  useHistoryFlags,
  useRoller,
} from '@/lib/themeroller/store'
import { DEFAULT_THEME_ID } from '@/lib/themeroller/types'
import { COLOR_THEME_STORAGE_KEY, DEFAULT_COLOR_THEME } from '@/lib/themes'
import { TOOLBAR_SLOT_ID } from '../studio-nav'
import type { CatalogIndex } from './catalog'
import { Picker } from './picker'

export type Viewport = 'desktop' | 'tablet' | 'mobile'

const VIEWPORTS = [
  { id: 'desktop', icon: MonitorIcon, label: 'Desktop' },
  { id: 'tablet', icon: TabletIcon, label: 'Tablet (768px)' },
  { id: 'mobile', icon: SmartphoneIcon, label: 'Mobile (375px)' },
] as const

function IconBtn({
  label,
  onClick,
  disabled,
  active,
  children,
}: {
  label: string
  onClick?: () => void
  disabled?: boolean
  active?: boolean
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={active}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'flex size-8 cursor-pointer items-center justify-center rounded-md text-(--studio-muted-fg) transition-colors hover:bg-(--studio-muted) hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40',
        active && 'bg-(--studio-muted) text-foreground',
      )}
    >
      {children}
    </button>
  )
}

const Divider = () => <span aria-hidden className="mx-1 h-5 w-px bg-border" />

function download(name: string, text: string, type: string) {
  const url = URL.createObjectURL(new Blob([text], { type }))
  const a = document.createElement('a')
  a.href = url
  a.download = name
  a.click()
  URL.revokeObjectURL(url)
}

interface Props {
  index: CatalogIndex
  /** Canvas controls, Themeroller only */
  canvas?: {
    viewport: Viewport
    onViewport: (v: Viewport) => void
    zoom: number
    onZoom: (z: number) => void
  }
}

export function Toolbar({ index, canvas }: Props) {
  const [slot, setSlot] = useState<HTMLElement | null>(null)
  const { themes, activeThemeId, persist } = useRoller()
  const { canUndo, canRedo } = useHistoryFlags()
  const [applied, setApplied] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  const theme = themes[activeThemeId]

  useEffect(() => {
    setSlot(document.getElementById(TOOLBAR_SLOT_ID))
    setApplied(localStorage.getItem(COLOR_THEME_STORAGE_KEY) === 'custom')
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement
      if (el.matches('input, textarea, select, [contenteditable]')) return
      if (!(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== 'z') return
      e.preventDefault()
      if (e.shiftKey) redo()
      else undo()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const applySiteWide = () => {
    const next = !applied
    setApplied(next)
    const root = document.documentElement
    if (next) {
      localStorage.setItem(COLOR_THEME_STORAGE_KEY, 'custom')
      root.setAttribute('data-theme', 'custom')
    } else {
      localStorage.setItem(COLOR_THEME_STORAGE_KEY, DEFAULT_COLOR_THEME)
      root.removeAttribute('data-theme')
    }
  }

  const fromShipped = (name: string) => {
    const tokens = index.shipped.get(name) ?? []
    const vars: Record<string, { light?: string; dark?: string }> = {}
    const comps: Record<string, Record<string, { light?: string; dark?: string }>> = {}
    for (const t of tokens) {
      const value = { light: t.value, ...(t.darkValue ? { dark: t.darkValue } : {}) }
      if (t.path?.[0] === 'comp') {
        const cssVar = t.path.slice(1).join('-')
        const subset = index.byVar.get(cssVar)?.subset ?? t.path[1]
        ;(comps[subset] ??= {})[cssVar] = value
      } else if (t.path?.[0] !== 'context' && index.byVar.has(t.cssVar)) vars[t.cssVar] = value
    }
    addTheme(createTheme(`${name[0].toUpperCase()}${name.slice(1)} copy`, { vars, comps }))
  }

  const exportJson = () =>
    theme && download(`${theme.name.replace(/\W+/g, '-').toLowerCase()}.json`, JSON.stringify(exportThemeJson(theme, index.byVar), null, 2), 'application/json')

  const importJson = async (file: File) => {
    try {
      const parsed = importThemeJson(JSON.parse(await file.text()), index.byVar, file.name.replace(/\.json$/, ''))
      addTheme(createTheme(parsed.name, { vars: parsed.vars, comps: parsed.comps }))
    } catch {
      window.alert('Could not read theme JSON.')
    }
  }

  if (!slot) return null

  return createPortal(
    <>
      <Picker
        triggerLabel="Switch theme"
        trigger={<span className="max-w-32 truncate font-medium">{theme?.name}</span>}
        triggerClassName="h-8 border border-(--studio-line) bg-(--studio-field) px-2.5 text-xs"
        items={Object.values(themes).map((t) => ({
          id: t.id,
          label: t.name,
          hint: t.id === activeThemeId ? 'active' : undefined,
          deletable: t.id !== DEFAULT_THEME_ID,
        }))}
        onPick={setActiveTheme}
        onDelete={(id) => window.confirm(`Delete "${themes[id]?.name}"?`) && deleteTheme(id)}
        deleteLabel={(item) => `Delete theme "${item.label}"`}
        placeholder="Find theme…"
        align="right"
      />
      <input
        aria-label="Theme name"
        value={theme?.name ?? ''}
        onChange={(e) => renameTheme(e.target.value)}
        className="h-8 w-32 rounded-md border border-transparent bg-transparent px-2 text-xs outline-none hover:border-(--studio-line) focus-visible:border-(--studio-line) focus-visible:ring-2 focus-visible:ring-ring"
      />
      <IconBtn label="New empty theme" onClick={() => addTheme(createTheme('Untitled'))}>
        <PlusIcon className="size-4" />
      </IconBtn>
      <IconBtn label="Duplicate theme" onClick={() => duplicateTheme()}>
        <CopyIcon className="size-4" />
      </IconBtn>
      <Picker
        triggerLabel="New theme from shipped theme"
        trigger={<span className="text-[11px]">From…</span>}
        triggerClassName="h-8 px-2 text-(--studio-muted-fg) hover:bg-(--studio-muted) hover:text-foreground"
        items={[...index.shipped.keys()].map((n) => ({ id: n, label: n }))}
        onPick={fromShipped}
        placeholder="Shipped theme…"
        align="right"
      />
      <IconBtn
        label="Delete theme"
        disabled={Object.keys(themes).length <= 1}
        onClick={() => window.confirm(`Delete "${theme?.name}"?`) && deleteTheme(activeThemeId)}
      >
        <Trash2Icon className="size-4" />
      </IconBtn>

      {canvas && (
        <>
          <Divider />
          {VIEWPORTS.map(({ id, icon: Icon, label }) => (
            <IconBtn key={id} label={label} active={canvas.viewport === id} onClick={() => canvas.onViewport(id)}>
              <Icon className="size-4" />
            </IconBtn>
          ))}
          <select
            aria-label="Zoom"
            value={canvas.zoom}
            onChange={(e) => canvas.onZoom(Number(e.target.value))}
            className="h-8 cursor-pointer rounded-md border border-transparent bg-transparent px-1 text-xs text-(--studio-muted-fg) hover:border-(--studio-line) focus-visible:ring-2 focus-visible:ring-ring"
          >
            {[50, 75, 100, 125, 150].map((z) => (
              <option key={z} value={z}>
                {z}%
              </option>
            ))}
          </select>
        </>
      )}

      <Divider />
      <IconBtn label="Undo (⌘Z)" disabled={!canUndo} onClick={undo}>
        <Undo2Icon className="size-4" />
      </IconBtn>
      <IconBtn label="Redo (⇧⌘Z)" disabled={!canRedo} onClick={redo}>
        <Redo2Icon className="size-4" />
      </IconBtn>
      <IconBtn
        label={persist === 'local' ? 'Saved permanently in this browser — click to keep for this session only' : 'Kept for this session only — click to save permanently'}
        active={persist === 'session'}
        onClick={() => setPersistMode(persist === 'local' ? 'session' : 'local')}
      >
        {persist === 'local' ? <HardDriveIcon className="size-4" /> : <ClockIcon className="size-4" />}
      </IconBtn>
      <IconBtn label="Apply custom theme to the whole site" active={applied} onClick={applySiteWide}>
        <GlobeIcon className="size-4" />
      </IconBtn>

      <Divider />
      <IconBtn label="Export theme JSON" onClick={exportJson}>
        <DownloadIcon className="size-4" />
      </IconBtn>
      <IconBtn label="Export CSS" onClick={() => download('toui-theme.css', exportCss(getState()), 'text/css')}>
        <span className="text-[10px] font-bold">CSS</span>
      </IconBtn>
      <IconBtn label="Import theme JSON" onClick={() => fileRef.current?.click()}>
        <UploadIcon className="size-4" />
      </IconBtn>
      <input
        ref={fileRef}
        type="file"
        accept="application/json,.json"
        hidden
        onChange={(e) => {
          const f = e.target.files?.[0]
          if (f) void importJson(f)
          e.target.value = ''
        }}
      />
      <IconBtn label="Reset everything" onClick={() => window.confirm('Reset all overrides, themes and canvas?') && resetAll()}>
        <RotateCcwIcon className="size-4" />
      </IconBtn>
    </>,
    slot,
  )
}
