'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { ArrowLeftIcon, PaletteIcon, TableIcon } from 'lucide-react'
import { useTheme } from 'next-themes'
import { MoonIcon, SunIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export const TOOLBAR_SLOT_ID = 'studio-toolbar-slot'

const TABS = [
  { href: '/tokens', label: 'Tokens', icon: TableIcon },
  { href: '/themeroller', label: 'Themeroller', icon: PaletteIcon },
] as const

export function StudioNav() {
  const pathname = usePathname()
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const isDark = mounted && resolvedTheme === 'dark'

  return (
    <header className="flex h-11 shrink-0 items-center gap-3 border-b border-border bg-card px-2 text-[13px]">
      <Link
        href="/"
        aria-label="Back to site"
        title="Back to site"
        className="flex size-8 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <ArrowLeftIcon className="size-4" />
      </Link>

      <nav aria-label="Studio" className="flex items-center gap-0.5 rounded-lg bg-muted p-0.5">
        {TABS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'flex h-7 cursor-pointer items-center gap-1.5 rounded-md px-3 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                active
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              <Icon className="size-3.5" />
              {label}
            </Link>
          )
        })}
      </nav>

      <div id={TOOLBAR_SLOT_ID} className="flex min-w-0 flex-1 items-center justify-end gap-1" />

      <button
        type="button"
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        title={isDark ? 'Light mode' : 'Dark mode'}
        onClick={() => setTheme(isDark ? 'light' : 'dark')}
        className="flex size-8 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {isDark ? <SunIcon className="size-4" /> : <MoonIcon className="size-4" />}
      </button>
    </header>
  )
}
