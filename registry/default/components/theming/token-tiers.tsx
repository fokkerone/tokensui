/**
 * Token Tier Diagram — visualises the 3-tier DTCG pipeline.
 * Base → Semantic → Component tokens, with arrows.
 */
export default function TokenTierDiagram() {
  const tiers = [
    {
      label: 'Tier 1 — Base',
      sublabel: 'tokens/base/**',
      color: 'bg-muted text-muted-foreground border-border',
      items: ['--color-zinc-900', '--color-rose-500', '--color-blue-600', '--font-sans', '--ease-spring'],
    },
    {
      label: 'Tier 2 — Semantic',
      sublabel: 'tokens/semantic/**',
      color: 'bg-secondary text-secondary-foreground border-border',
      items: ['--primary', '--background', '--radius', '--components-height-md', '--components-px-md'],
    },
    {
      label: 'Tier 3 — Component',
      sublabel: 'tokens/components/**',
      color: 'bg-primary/10 text-foreground border-primary/20',
      items: ['--c-button-height-md', '--c-input-height-md', '--c-badge-px-md', '--badge-radius-md'],
    },
  ]

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch sm:gap-4 text-sm">
      {tiers.map((tier, i) => (
        <div key={tier.label} className="flex flex-1 flex-col sm:flex-row sm:items-center gap-3">
          <div className={`flex-1 rounded-lg border p-4 space-y-2 ${tier.color}`}>
            <div className="font-semibold text-xs uppercase tracking-wider opacity-70">{tier.sublabel}</div>
            <div className="font-bold">{tier.label}</div>
            <ul className="space-y-1">
              {tier.items.map((item) => (
                <li key={item} className="font-mono text-xs opacity-80">{item}</li>
              ))}
            </ul>
          </div>
          {i < tiers.length - 1 && (
            <div className="flex items-center justify-center text-muted-foreground sm:text-lg rotate-90 sm:rotate-0">
              →
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
