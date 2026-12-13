'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { PREVIEWS } from '@/lib/themeroller/previews.generated'
import { useIsDark } from '@/lib/themeroller/use-dark'
import { ToastProvider } from '@/registry/default/ui/toast/base'
import { cn } from '@/lib/utils'
import { CUSTOM_THEME_NAME } from '@/lib/themeroller/types'
import { addComponent, hydrate, setSolo, useRoller } from '@/lib/themeroller/store'
import { indexCatalog, type CatalogToken } from './catalog'
import { Inspector } from './inspector'
import { LayersPanel } from './layers-panel'
import { PreviewFrame } from './preview-frame'
import { useTool } from './part-store'
import { SelectionOverlay, ToolSwitch } from './select-tool'
import { CatalogContext } from './link-picker'
import { TokenGraph } from './token-graph'
import { Toolbar, type Viewport } from './toolbar'

const WIDTH: Record<Viewport, string> = { desktop: '100%', tablet: '768px', mobile: '375px' }

export function Themeroller({ catalog }: { catalog: CatalogToken[] }) {
  const index = useMemo(() => indexCatalog(catalog), [catalog])
  const { workspace } = useRoller()
  const mode = useIsDark() ? 'dark' : 'light'
  const [tab, setTab] = useState<'standard' | 'theme' | 'component'>('standard')
  const [viewport, setViewport] = useState<Viewport>('desktop')
  const [zoom, setZoom] = useState(100)

  // built-in colour themes on <html> (blue, rose, …) would bleed into the canvas;
  // start from the shadcn defaults and layer only the custom theme on top
  useEffect(() => {
    const root = document.documentElement
    const prev = root.getAttribute('data-theme')
    root.setAttribute('data-theme', CUSTOM_THEME_NAME)
    return () => {
      if (prev) root.setAttribute('data-theme', prev)
      else root.removeAttribute('data-theme')
    }
  }, [])
  useEffect(() => {
    const name = new URLSearchParams(window.location.search).get('component')
    if (!name || !(name in PREVIEWS)) return
    hydrate()
    setSolo(null)
    addComponent(name)
  }, [])
  const column = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLDivElement>(null)
  const tool = useTool()
  const [graphH, setGraphH] = useState(360)
  useEffect(() => {
    const saved = Number(localStorage.getItem('toui:themeroller:graph-h'))
    if (saved >= 120) setGraphH(saved)
  }, [])
  useEffect(() => localStorage.setItem('toui:themeroller:graph-h', String(graphH)), [graphH])
  const startDrag = useCallback((e: React.PointerEvent) => {
    e.preventDefault()
    const el = e.currentTarget as HTMLElement
    el.setPointerCapture(e.pointerId)
    const move = (ev: PointerEvent) => {
      const r = column.current?.getBoundingClientRect()
      if (!r) return
      setGraphH(Math.round(Math.min(r.height - 120, Math.max(120, r.bottom - ev.clientY))))
    }
    const up = () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
  }, [])

  const visible = workspace.solo ? [workspace.solo] : workspace.components

  return (
    <ToastProvider>
    <CatalogContext.Provider value={index}>
    <div className="absolute inset-0 flex min-h-0">
      <Toolbar index={index} viewport={viewport} onViewport={setViewport} zoom={zoom} onZoom={setZoom} />
      <LayersPanel available={index.componentNames.filter((n) => n in PREVIEWS)} />

      <div ref={column} className="flex min-w-0 flex-1 flex-col">
        <div className="relative flex h-10 shrink-0 items-center justify-center border-b border-(--studio-line) bg-(--studio-panel) px-3">
          <ToolSwitch />
          {tool === 'select' && (
            <p className="absolute right-3 hidden text-[11px] text-(--studio-muted-fg) xl:block">
              Click selects · Alt+click parent · arrows move · Esc ends
            </p>
          )}
        </div>
        <div
          ref={canvas}
          className={cn(
            'relative min-h-0 min-w-0 flex-1 overflow-auto bg-(--studio-canvas)',
            tool === 'select' && 'cursor-crosshair [&_*]:cursor-crosshair!',
          )}
          style={{
            backgroundImage: 'radial-gradient(color-mix(in oklab, var(--foreground) 12%, transparent) 1px, transparent 1px)',
            backgroundSize: '16px 16px',
          }}
          onClick={(e) => e.target === e.currentTarget && setTab((t) => t)}
        >
          <SelectionOverlay box={canvas} />
          <div
            data-theme={CUSTOM_THEME_NAME}
            className={cn('mx-auto my-6 rounded-xl bg-background font-sans text-foreground shadow-xl ring-1 ring-(--studio-line) transition-[width] duration-200')}
            style={{ width: WIDTH[viewport], maxWidth: 'calc(100% - 3rem)', zoom: zoom / 100 }}
          >
            <div className="grid grid-cols-[repeat(auto-fill,minmax(24rem,1fr))] gap-4 p-4">
              {visible.map((name) => (
                <PreviewFrame
                  key={name}
                  name={name}
                  selected={workspace.selected === name}
                  solo={workspace.solo === name}
                  hidden={workspace.hidden.includes(name)}
                />
              ))}
              {visible.length === 0 && (
                <p className="col-span-full py-24 text-center text-sm text-(--studio-muted-fg)">
                  Nothing on the canvas. Add components in the left panel.
                </p>
              )}
            </div>
          </div>
        </div>
        {workspace.selected && (
          <>
            <div
              role="separator"
              aria-orientation="horizontal"
              aria-label="Resize token graph"
              tabIndex={0}
              onPointerDown={startDrag}
              onKeyDown={(e) => {
                if (e.key === 'ArrowUp') setGraphH((h) => h + 24)
                if (e.key === 'ArrowDown') setGraphH((h) => Math.max(120, h - 24))
              }}
              className="group/sep relative z-10 h-1.5 shrink-0 cursor-row-resize touch-none border-y border-(--studio-line) bg-(--studio-muted) hover:bg-primary/30 focus-visible:bg-primary/40 focus-visible:outline-none"
            >
              <span className="absolute left-1/2 top-1/2 h-0.5 w-10 -translate-x-1/2 -translate-y-1/2 rounded bg-muted-foreground/40" />
            </div>
            <div className="shrink-0" style={{ height: graphH }}>
              <TokenGraph key={workspace.selected} index={index} name={workspace.selected} mode={mode} />
            </div>
          </>
        )}
      </div>

      <Inspector index={index} mode={mode} tab={tab} onTab={setTab} />
    </div>
    </CatalogContext.Provider>
    </ToastProvider>
  )
}
