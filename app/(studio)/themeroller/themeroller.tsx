'use client'

import { useMemo, useState } from 'react'
import { useIsDark } from '@/lib/themeroller/use-dark'
import { ToastProvider } from '@/registry/default/ui/toast/base'
import { cn } from '@/lib/utils'
import { CUSTOM_THEME_NAME } from '@/lib/themeroller/types'
import { useRoller } from '@/lib/themeroller/store'
import { indexCatalog, type CatalogToken } from './catalog'
import { Inspector } from './inspector'
import { LayersPanel } from './layers-panel'
import { PreviewFrame } from './preview-frame'
import { Toolbar, type Viewport } from './toolbar'

const WIDTH: Record<Viewport, string> = { desktop: '100%', tablet: '768px', mobile: '375px' }

export function Themeroller({ catalog }: { catalog: CatalogToken[] }) {
  const index = useMemo(() => indexCatalog(catalog), [catalog])
  const { workspace } = useRoller()
  const mode = useIsDark() ? 'dark' : 'light'
  const [tab, setTab] = useState<'standard' | 'theme' | 'component'>('standard')
  const [viewport, setViewport] = useState<Viewport>('desktop')
  const [zoom, setZoom] = useState(100)

  const visible = workspace.solo ? [workspace.solo] : workspace.components

  return (
    <ToastProvider>
    <div className="absolute inset-0 flex min-h-0">
      <Toolbar index={index} viewport={viewport} onViewport={setViewport} zoom={zoom} onZoom={setZoom} />
      <LayersPanel available={index.componentNames} />

      <div
        className="relative min-w-0 flex-1 overflow-auto bg-muted/40"
        style={{
          backgroundImage: 'radial-gradient(color-mix(in oklab, var(--foreground) 12%, transparent) 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }}
        onClick={(e) => e.target === e.currentTarget && setTab((t) => t)}
      >
        <div
          data-theme={CUSTOM_THEME_NAME}
          className={cn('mx-auto my-6 rounded-xl bg-background text-foreground shadow-xl ring-1 ring-border transition-[width] duration-200')}
          style={{ width: WIDTH[viewport], maxWidth: '100%', zoom: zoom / 100 }}
        >
          <div className="grid grid-cols-[repeat(auto-fill,minmax(26rem,1fr))] gap-4 p-4">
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
              <p className="col-span-full py-24 text-center text-sm text-muted-foreground">
                Nothing on the canvas. Add components in the left panel.
              </p>
            )}
          </div>
        </div>
      </div>

      <Inspector index={index} mode={mode} tab={tab} onTab={setTab} />
    </div>
    </ToastProvider>
  )
}
