/**
 * CSS variable resolution tree for a button in "rose" theme.
 * Shows how --button-height-md resolves through 3 tiers to a px value.
 */
export default function TokenResolutionTree() {
  return (
    <div className="text-sm font-mono space-y-0 overflow-x-auto">
      {/* Active theme context banner */}
      <div className="mb-4 flex flex-wrap gap-2">
        {[
          { attr: 'data-theme="rose"', desc: 'color + shape theme' },
          { attr: 'class="dark"',       desc: 'dark mode' },
        ].map((tag) => (
          <span key={tag.attr} className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 border border-primary/20 px-2.5 py-0.5 text-xs">
            <code className="text-primary">{tag.attr}</code>
            <span className="text-muted-foreground">— {tag.desc}</span>
          </span>
        ))}
      </div>

      {/* Resolution tree */}
      <div className="rounded-lg border border-border bg-card overflow-hidden divide-y divide-border">
        {[
          {
            label: 'Component reads',
            var: '--button-radius',
            resolves: 'var(--components-radius-sm)',
            tier: 'Tier 3',
            tierColor: 'bg-primary/10 text-primary',
          },
          {
            label: '↳ which is',
            var: '--components-radius-sm',
            resolves: 'var(--radius-md)',
            tier: 'Tier 2',
            tierColor: 'bg-secondary text-secondary-foreground',
          },
          {
            label: '↳ which is',
            var: '--radius-md',
            resolves: 'calc(var(--radius) - 2px)',
            tier: 'Tier 2',
            tierColor: 'bg-secondary text-secondary-foreground',
          },
          {
            label: '↳ [data-theme="rose"] overrides',
            var: '--radius',
            resolves: '0.75rem',
            tier: 'Theme',
            tierColor: 'bg-accent text-accent-foreground',
            highlight: true,
          },
          {
            label: '↳ resolved pixel value',
            var: '--button-radius',
            resolves: 'calc(0.75rem - 2px) = 10px',
            tier: 'Result',
            tierColor: 'bg-muted text-muted-foreground',
            result: true,
          },
        ].map((row) => (
          <div
            key={row.var + row.label}
            className={`flex flex-wrap items-center gap-3 px-4 py-2.5 text-xs ${row.highlight ? 'bg-primary/5' : ''}`}
          >
            <span className="text-muted-foreground w-44 shrink-0">{row.label}</span>
            <code className="text-foreground font-semibold">{row.var}</code>
            <span className="text-muted-foreground">→</span>
            <code className={`${row.result ? 'text-success font-bold' : 'text-foreground'}`}>{row.resolves}</code>
            <span className={`ml-auto text-xs px-1.5 py-0.5 rounded font-sans ${row.tierColor}`}>{row.tier}</span>
          </div>
        ))}
      </div>

      <p className="pt-3 text-xs text-muted-foreground font-sans">
        The browser resolves the full <code>var()</code> chain at paint time. Changing <code>--radius</code> via <code>data-theme</code> instantly re-paints all components — no JS required.
      </p>
    </div>
  )
}
