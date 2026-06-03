'use client'

import { useCallback, useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { cn } from '@/lib/utils'
import {
  COLOR_THEMES,
  COLOR_THEME_STORAGE_KEY,
  DEFAULT_COLOR_THEME,
} from '@/lib/themes'

export function ThemeSwitcher({ className }: { className?: string }) {
  const { resolvedTheme } = useTheme()
  const [activeTheme, setActiveTheme] = useState<string>(DEFAULT_COLOR_THEME)
  const [mounted, setMounted] = useState(false)

  // Read persisted color theme on mount
  useEffect(() => {
    setMounted(true)
    const stored = localStorage.getItem(COLOR_THEME_STORAGE_KEY)
    const initial = stored ?? DEFAULT_COLOR_THEME
    setActiveTheme(initial)
    applyTheme(initial)
  }, [])

  const applyTheme = useCallback((name: string) => {
    const el = document.documentElement
    if (name === DEFAULT_COLOR_THEME) {
      el.removeAttribute('data-theme')
    } else {
      el.setAttribute('data-theme', name)
    }
  }, [])

  const handleSelect = useCallback(
    (name: string) => {
      setActiveTheme(name)
      applyTheme(name)
      localStorage.setItem(COLOR_THEME_STORAGE_KEY, name)
    },
    [applyTheme],
  )

  const isDark = resolvedTheme === 'dark'

  if (!mounted) {
    // Render placeholder swatches to avoid layout shift
    return (
      <div className={cn('flex items-center gap-1', className)}>
        {COLOR_THEMES.map((t) => (
          <div
            key={t.name}
            className="size-5 rounded-full opacity-0"
            aria-hidden="true"
          />
        ))}
      </div>
    )
  }

  return (
    <div
      role="radiogroup"
      aria-label="Color theme"
      className={cn('flex items-center gap-1', className)}
    >
      {COLOR_THEMES.map((t) => {
        const isActive = activeTheme === t.name
        const swatchColor = isDark ? t.primaryDark : t.primary
        return (
          <button
            key={t.name}
            role="radio"
            aria-checked={isActive}
            aria-label={t.label}
            title={`${t.label} — ${t.description}`}
            onClick={() => handleSelect(t.name)}
            className={cn(
              'size-5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
              isActive
                ? 'scale-110 ring-2 ring-ring ring-offset-2 ring-offset-background'
                : 'opacity-70 hover:opacity-100 hover:scale-105',
            )}
            style={{ backgroundColor: swatchColor }}
          />
        )
      })}
    </div>
  )
}
