/**
 * Component token chain diagram — traces the path from DTCG JSON
 * through CSS vars to Tailwind class to rendered pixel for a button.
 */
export default function ComponentTokenChain() {
  const chain = [
    {
      layer: 'DTCG Token',
      file: 'tokens/components/button.json',
      code: `"button": {\n  "height": {\n    "md": { "$value": "var(--components-height-md)" }\n  },\n  "radius": { "$value": "var(--components-radius-sm)" }\n}`,
      bg: 'bg-muted',
      border: 'border-border',
      label: 'JSON source',
    },
    {
      layer: 'CSS Custom Property',
      file: 'tokens/output/tokens.css',
      code: `:root {\n  --c-button-height-md: var(--components-height-md);\n  --button-radius:    var(--components-radius-sm);\n}`,
      bg: 'bg-secondary',
      border: 'border-border',
      label: 'Style Dictionary output',
    },
    {
      layer: 'Tailwind Token Map',
      file: 'registry/default/ui/button/tokens.ts',
      code: `export const buttonSizes = {\n  md: {\n    height: 'h-(--c-button-height-md)',\n    radius: 'rounded-(--button-radius)',\n    px:     'px-(--c-button-px-md)',\n  }\n}`,
      bg: 'bg-accent',
      border: 'border-border',
      label: 'Token map',
    },
    {
      layer: 'CVA Variants',
      file: 'registry/default/ui/button/variants.ts',
      code: `export const buttonVariants = cva('...', {\n  variants: {\n    size: {\n      md: tokens(buttonSizes, 'md'),\n      //  ↳ joins all class strings\n    }\n  }\n})`,
      bg: 'bg-primary/10',
      border: 'border-primary/20',
      label: 'CVA variants',
    },
    {
      layer: 'Component Prop',
      file: 'registry/default/ui/button/base.tsx',
      code: `<Button size="md" variant="default">\n  Save changes\n</Button>`,
      bg: 'bg-primary',
      border: 'border-primary',
      label: 'Rendered element',
      dark: true,
    },
  ]

  return (
    <div className="space-y-2 text-sm">
      {chain.map((step, i) => (
        <div key={step.layer} className="flex gap-3">
          {/* Step number */}
          <div className="flex flex-col items-center gap-1 pt-1">
            <div className="size-6 shrink-0 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold">
              {i + 1}
            </div>
            {i < chain.length - 1 && (
              <div className="w-px flex-1 bg-border min-h-4" />
            )}
          </div>

          {/* Card */}
          <div className={`flex-1 mb-2 rounded-lg border p-3 space-y-1.5 ${step.bg} ${step.border}`}>
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-semibold text-xs">{step.layer}</span>
              <span className="font-mono text-xs text-muted-foreground truncate">{step.file}</span>
            </div>
            <pre className="text-xs font-mono leading-relaxed whitespace-pre overflow-x-auto opacity-80 bg-background/40 rounded px-2 py-1.5">
              {step.code}
            </pre>
          </div>
        </div>
      ))}
    </div>
  )
}
