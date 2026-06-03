/**
 * Theme Switcher Demo — shows all 5 built-in themes with their personality.
 * Renders a mini card for each theme to compare color + shape side-by-side.
 */
import { Badge } from '@/registry/default/ui/badge/base'
import { Button } from '@/registry/default/ui/button/base'

const themes = [
  { name: 'Default',  radius: '0.625rem', primary: 'oklch(0.205 0 0)',      fg: 'oklch(0.985 0 0)',  desc: 'Balanced · neutral' },
  { name: 'Rose',     radius: '0.75rem',  primary: 'oklch(0.645 0.246 16)', fg: 'oklch(0.985 0 0)',  desc: 'Soft · rounded' },
  { name: 'Blue',     radius: '0.25rem',  primary: 'oklch(0.546 0.245 263)',fg: 'oklch(0.985 0 0)',  desc: 'Sharp · minimal' },
  { name: 'Green',    radius: '1rem',     primary: 'oklch(0.627 0.194 149)', fg: 'oklch(0.985 0 0)',  desc: 'Spacious · open' },
  { name: 'Orange',   radius: '1.5rem',   primary: 'oklch(0.769 0.188 70)',  fg: 'oklch(0.145 0 0)',  desc: 'Pill · playful' },
]

export default function ThemeSwitcherDemo() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {themes.map((theme) => (
        <div
          key={theme.name}
          className="rounded-xl border border-border bg-card p-5 space-y-4"
          style={{ '--radius': theme.radius } as React.CSSProperties}
        >
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold text-sm text-card-foreground">{theme.name}</div>
              <div className="text-xs text-muted-foreground">{theme.desc}</div>
            </div>
            <div
              className="size-6 rounded-full border-2 border-border"
              style={{ backgroundColor: theme.primary }}
            />
          </div>

          {/* Mock UI using inline style to preview the theme */}
          <div className="space-y-2">
            <div
              className="flex h-9 items-center justify-center text-xs font-medium"
              style={{
                backgroundColor: theme.primary,
                color: theme.fg,
                borderRadius: theme.radius,
                paddingLeft: '1rem',
                paddingRight: '1rem',
              }}
            >
              Primary Button
            </div>
            <div
              className="flex h-9 items-center justify-center text-xs border"
              style={{
                borderRadius: theme.radius,
                borderColor: 'var(--border)',
                color: 'var(--foreground)',
              }}
            >
              Outline Button
            </div>
          </div>

          {/* Radius indicator */}
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <code className="font-mono bg-muted px-1.5 py-0.5 rounded text-xs">--radius: {theme.radius}</code>
          </div>
        </div>
      ))}
    </div>
  )
}
