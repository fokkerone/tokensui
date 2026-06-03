/**
 * Component scale token reference — heights, padding, radii, gaps.
 * Shows how --component-* tokens map to component sizes.
 */
export default function ComponentScale() {
  const sizes = ['2xs', 'xs', 'sm', 'md', 'lg', 'xl'] as const

  const heightMap: Record<string, string> = {
    '2xs': 'h-(--component-height-2xs)',
    'xs':  'h-(--component-height-xs)',
    'sm':  'h-(--component-height-sm)',
    'md':  'h-(--component-height-md)',
    'lg':  'h-(--component-height-lg)',
    'xl':  'h-(--component-height-xl)',
  }
  const paddingMap: Record<string, string> = {
    '2xs': 'px-(--component-px-2xs)',
    'xs':  'px-(--component-px-xs)',
    'sm':  'px-(--component-px-sm)',
    'md':  'px-(--component-px-md)',
    'lg':  'px-(--component-px-lg)',
    'xl':  'px-(--component-px-xl)',
  }
  const radiusMap: Record<string, string> = {
    '2xs': 'rounded-(--component-radius-xs)',
    'xs':  'rounded-(--component-radius-xs)',
    'sm':  'rounded-(--component-radius-sm)',
    'md':  'rounded-(--component-radius-md)',
    'lg':  'rounded-(--component-radius-lg)',
    'xl':  'rounded-(--component-radius-xl)',
  }

  return (
    <div className="space-y-6 text-sm">
      <div>
        <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Component Heights — <code className="font-mono normal-case">--component-height-*</code>
        </h4>
        <div className="flex flex-wrap items-end gap-3">
          {sizes.map((size) => (
            <div key={size} className="flex flex-col items-center gap-1">
              <div
                className={`w-16 bg-primary rounded-(--component-radius-md) flex items-center justify-center text-primary-foreground font-mono text-xs ${heightMap[size]}`}
              >
                {size}
              </div>
              <span className="text-xs text-muted-foreground font-mono">height-{size}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Component Radii — <code className="font-mono normal-case">--component-radius-*</code>
        </h4>
        <div className="flex flex-wrap gap-3">
          {['xs', 'sm', 'md', 'lg', 'xl', 'full'].map((size) => (
            <div key={size} className="flex flex-col items-center gap-1">
              <div
                className={`h-10 w-24 bg-secondary border border-border flex items-center justify-center text-secondary-foreground font-mono text-xs rounded-(--component-radius-${size})`}
              >
                {size}
              </div>
              <span className="text-xs text-muted-foreground font-mono">radius-{size}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Horizontal Padding — <code className="font-mono normal-case">--component-px-*</code>
        </h4>
        <div className="space-y-2">
          {sizes.map((size) => (
            <div key={size} className="flex items-center gap-3">
              <span className="w-6 text-xs text-muted-foreground font-mono">{size}</span>
              <div
                className={`h-8 bg-accent border border-border rounded-(--component-radius-md) flex items-center text-accent-foreground font-mono text-xs ${paddingMap[size]}`}
              >
                <span className="whitespace-nowrap">px-{size}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
