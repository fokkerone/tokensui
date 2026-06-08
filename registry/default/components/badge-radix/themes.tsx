import { Badge } from "@/registry/default/ui/badge/radix"

const THEMES = [
  { key: 'default', label: 'Default' },
  { key: 'rose',    label: 'Rose' },
  { key: 'blue',    label: 'Blue' },
  { key: 'green',   label: 'Green' },
  { key: 'orange',  label: 'Orange' },
] as const

const VARIANTS = ['primary', 'secondary', 'success', 'warning', 'destructive', 'info'] as const
const SIZES    = ['sm', 'md', 'lg'] as const

export default function BadgeThemesDemo() {
  return (
    <div className="flex flex-col gap-6">
      {THEMES.map(({ key, label }) => (
        <div
          key={key}
          data-theme={key === 'default' ? undefined : key}
          className="rounded-xl border border-border bg-card p-5 space-y-4"
        >
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
            {label}
          </p>

          {/* Variants × default appearance */}
          <div className="flex flex-wrap gap-2">
            {VARIANTS.map(v => (
              <Badge key={v} variant={v}>{v}</Badge>
            ))}
          </div>

          {/* Light appearance */}
          <div className="flex flex-wrap gap-2">
            {VARIANTS.map(v => (
              <Badge key={v} variant={v} appearance="light">{v}</Badge>
            ))}
          </div>

          {/* Sizes — primary solid */}
          <div className="flex flex-wrap items-center gap-2">
            {SIZES.map(s => (
              <Badge key={s} size={s}>size {s}</Badge>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
