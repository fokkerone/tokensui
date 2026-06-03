/**
 * Colour slot pattern — shows how badge variant sets --badge-bg / --badge-text
 * and appearance consumes them, enabling N×M combinations from 2 dimensions.
 */
import { Badge } from '@/registry/default/ui/badge/base'

const variants = ['primary', 'secondary', 'success', 'warning', 'info', 'destructive'] as const
const appearances = ['default', 'light', 'outline', 'ghost'] as const

export default function ColorSlotPattern() {
  return (
    <div className="space-y-6 text-sm">
      {/* Grid showing all combinations */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr>
              <th className="text-left pb-2 text-muted-foreground font-medium pr-4">variant ↓ / appearance →</th>
              {appearances.map((a) => (
                <th key={a} className="pb-2 text-muted-foreground font-medium text-left px-2">{a}</th>
              ))}
            </tr>
          </thead>
          <tbody className="space-y-1">
            {variants.map((v) => (
              <tr key={v} className="border-t border-border">
                <td className="py-2 pr-4 font-mono text-muted-foreground">{v}</td>
                {appearances.map((a) => (
                  <td key={a} className="py-2 px-2">
                    <Badge variant={v} appearance={a} size="sm">{v}</Badge>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* How it works */}
      <div className="rounded-lg border border-border bg-card overflow-hidden divide-y divide-border">
        <div className="px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          How the colour slot pattern works
        </div>
        {[
          { step: '1', label: 'variant sets slots', code: '[--badge-bg:var(--color-success)]  [--badge-text:var(--color-success-foreground)]' },
          { step: '2', label: 'appearance consumes slots', code: 'bg-(--badge-bg)  text-(--badge-text)' },
          { step: '3', label: 'light appearance tints', code: 'bg-[color-mix(in_oklch,var(--badge-bg)_20%,transparent)]' },
          { step: '4', label: 'theme overrides primary', code: '[data-theme="rose"]  --primary: oklch(0.645 0.246 16.439)' },
        ].map((row) => (
          <div key={row.step} className="flex items-start gap-3 px-4 py-2.5 text-xs">
            <span className="size-5 shrink-0 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold mt-0.5">
              {row.step}
            </span>
            <div className="space-y-0.5">
              <div className="text-foreground font-medium">{row.label}</div>
              <code className="text-muted-foreground font-mono break-all">{row.code}</code>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
