/**
 * Semantic color token reference — all semantic colors with their CSS var names.
 */
export default function SemanticColors() {
  const groups = [
    {
      title: 'Surface',
      tokens: [
        { name: '--background', light: 'oklch(1 0 0)', dark: 'oklch(0.145 0 0)', cls: 'bg-background text-foreground border-border' },
        { name: '--card', light: 'oklch(1 0 0)', dark: 'oklch(0.205 0 0)', cls: 'bg-card text-card-foreground border-border' },
        { name: '--popover', light: 'oklch(1 0 0)', dark: 'oklch(0.205 0 0)', cls: 'bg-popover text-popover-foreground border-border' },
        { name: '--sidebar', light: 'oklch(0.985 0 0)', dark: 'oklch(0.205 0 0)', cls: 'bg-sidebar text-sidebar-foreground border-border' },
      ],
    },
    {
      title: 'Brand',
      tokens: [
        { name: '--primary', light: 'oklch(0.205 0 0)', dark: 'oklch(0.985 0 0)', cls: 'bg-primary text-primary-foreground' },
        { name: '--secondary', light: 'oklch(0.97 0 0)', dark: 'oklch(0.269 0 0)', cls: 'bg-secondary text-secondary-foreground' },
        { name: '--accent', light: 'oklch(0.97 0 0)', dark: 'oklch(0.269 0 0)', cls: 'bg-accent text-accent-foreground' },
        { name: '--muted', light: 'oklch(0.97 0 0)', dark: 'oklch(0.269 0 0)', cls: 'bg-muted text-muted-foreground' },
      ],
    },
    {
      title: 'Feedback',
      tokens: [
        { name: '--destructive', light: 'oklch(0.577 0.245 27)', dark: 'oklch(0.396 0.141 26)', cls: 'bg-destructive text-destructive-foreground' },
        { name: '--info', light: 'oklch(0.623 0.214 260)', dark: 'oklch(0.488 0.243 264)', cls: 'bg-info text-info-foreground' },
        { name: '--success', light: 'oklch(0.627 0.194 149)', dark: 'oklch(0.448 0.119 151)', cls: 'bg-success text-success-foreground' },
        { name: '--warning', light: 'oklch(0.769 0.188 70)', dark: 'oklch(0.666 0.179 58)', cls: 'bg-warning text-warning-foreground' },
      ],
    },
    {
      title: 'Chrome',
      tokens: [
        { name: '--border', light: 'oklch(0.922 0 0)', dark: 'oklch(1 0 0 / 10%)', cls: 'bg-border text-foreground' },
        { name: '--input', light: 'oklch(0.922 0 0)', dark: 'oklch(1 0 0 / 15%)', cls: 'bg-input text-foreground' },
        { name: '--ring', light: 'oklch(0.708 0 0)', dark: 'oklch(0.556 0 0)', cls: 'bg-ring' },
      ],
    },
  ]

  return (
    <div className="space-y-6 text-sm">
      {groups.map((group) => (
        <div key={group.title}>
          <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{group.title}</h4>
          <div className="grid gap-2 grid-cols-1 sm:grid-cols-2">
            {group.tokens.map((token) => (
              <div key={token.name} className="flex items-center gap-3 rounded-md border border-border bg-card px-3 py-2">
                <div className={`size-8 shrink-0 rounded-md border border-border ${token.cls}`} />
                <div className="min-w-0">
                  <div className="font-mono font-semibold truncate">{token.name}</div>
                  <div className="text-xs text-muted-foreground truncate">
                    <span title={`Light: ${token.light}`}>L: {token.light.replace('oklch(', '').replace(')', '').slice(0,12)}…</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
