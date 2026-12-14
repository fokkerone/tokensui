/**
 * Component scale token reference — heights, padding, radii, gaps.
 * Shows how --component-* tokens map to component sizes.
 */
export default function ComponentScale() {
  const sizes = ['2xs', 'xs', 'sm', 'md', 'lg', 'xl'] as const

  const heightMap: Record<string, string> = {
    '2xs': 'h-(--components-height-2xs)',
    'xs':  'h-(--components-height-xs)',
    'sm':  'h-(--components-height-sm)',
    'md':  'h-(--components-height-md)',
    'lg':  'h-(--components-height-lg)',
    'xl':  'h-(--components-height-xl)',
  }
  const paddingMap: Record<string, string> = {
    '2xs': 'px-(--components-px-2xs)',
    'xs':  'px-(--components-px-xs)',
    'sm':  'px-(--components-px-sm)',
    'md':  'px-(--components-px-md)',
    'lg':  'px-(--components-px-lg)',
    'xl':  'px-(--components-px-xl)',
  }
  const radiusMap: Record<string, string> = {
    '2xs': 'rounded-(--components-radius-xs)',
    'xs':  'rounded-(--components-radius-xs)',
    'sm':  'rounded-(--components-radius-sm)',
    'md':  'rounded-(--components-radius-md)',
    'lg':  'rounded-(--components-radius-lg)',
    'xl':  'rounded-(--components-radius-xl)',
  }

  return (
    <div className="space-y-6 text-sm">
      <div>
        <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Component Heights — <code className="font-mono normal-case">--components-height-*</code>
        </h4>
        <div className="flex flex-wrap items-end gap-3">
          {sizes.map((size) => (
            <div key={size} className="flex flex-col items-center gap-1">
              <div
                className={`w-16 bg-primary rounded-(--components-radius-md) flex items-center justify-center text-primary-foreground font-mono text-xs ${heightMap[size]}`}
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
          Component Radii — <code className="font-mono normal-case">--components-radius-*</code>
        </h4>
        <div className="flex flex-wrap gap-3">
          {['xs', 'sm', 'md', 'lg', 'xl', 'full'].map((size) => (
            <div key={size} className="flex flex-col items-center gap-1">
              <div
                className={`h-10 w-24 bg-secondary border border-border flex items-center justify-center text-secondary-foreground font-mono text-xs rounded-(--components-radius-${size})`}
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
          Horizontal Padding — <code className="font-mono normal-case">--components-px-*</code>
        </h4>
        <div className="space-y-2">
          {sizes.map((size) => (
            <div key={size} className="flex items-center gap-3">
              <span className="w-6 text-xs text-muted-foreground font-mono">{size}</span>
              <div
                className={`h-8 bg-accent border border-border rounded-(--components-radius-md) flex items-center text-accent-foreground font-mono text-xs ${paddingMap[size]}`}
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
