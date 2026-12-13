import { COMPONENT_TOKEN_DATA } from '@/lib/component-tokens-data'

// ── Types ─────────────────────────────────────────────────────────────────────
interface TokenRow {
  cssVar: string
  category: string
  value: string
  description?: string
}

// ── DTCG flattener ────────────────────────────────────────────────────────────
function flatten(
  obj: Record<string, unknown>,
  pathParts: string[] = [],
): TokenRow[] {
  if ('$value' in obj && typeof obj.$value === 'string') {
    return [{
      cssVar:       `--${pathParts.join('-')}`,
      category:     pathParts[1] ?? pathParts[0] ?? '',
      value:        obj.$value,
      description:  typeof obj.$description === 'string' ? obj.$description : undefined,
    }]
  }
  const results: TokenRow[] = []
  for (const [key, val] of Object.entries(obj)) {
    if (key.startsWith('$') || typeof val !== 'object' || val === null) continue
    results.push(...flatten(val as Record<string, unknown>, [...pathParts, key]))
  }
  return results
}

// ── Value formatter ───────────────────────────────────────────────────────────
// Splits a value like "var(--components-radius-sm)" into parts so the
// --var-name can be styled distinctly from the surrounding syntax.
function ValueCell({ value }: { value: string }) {
  const isRef = value.startsWith('var(')

  if (isRef) {
    const inner = value.replace(/^var\(/, '').replace(/\)$/, '')
    return (
      <code className="text-[12px]">
        <span className="text-muted-foreground/60">var(</span>
        <span className="text-blue-600 dark:text-blue-400">{inner}</span>
        <span className="text-muted-foreground/60">)</span>
      </code>
    )
  }

  if (value.includes('var(')) {
    // e.g. calc(var(--spacing) * 4.5)
    const formatted = value.replace(
      /var\((--[\w-]+)\)/g,
      '<var-ref>$1</var-ref>',
    )
    const parts = formatted.split(/(<var-ref>.*?<\/var-ref>)/)
    return (
      <code className="text-[12px]">
        {parts.map((part, i) => {
          const m = part.match(/^<var-ref>(.*?)<\/var-ref>$/)
          return m ? (
            <span key={i} className="text-blue-600 dark:text-blue-400">
              var({m[1]})
            </span>
          ) : (
            <span key={i}>{part}</span>
          )
        })}
      </code>
    )
  }

  return <code className="text-[12px]">{value}</code>
}

// ── Main component ────────────────────────────────────────────────────────────
export function ComponentTokens({ component }: { component: string }) {
  const rawData = COMPONENT_TOKEN_DATA[component]

  if (!rawData) {
    return (
      <p className="text-sm text-muted-foreground">
        No token data found for <code>{component}</code>.
      </p>
    )
  }

  // Flatten all tokens
  // $contexts: tokens this component passes to children, e.g. --input-group-button-height-xs
  const contexts = (rawData[component] as { $contexts?: Record<string, Record<string, unknown>> } | undefined)?.$contexts ?? {}
  const rows = [
    ...flatten(rawData),
    ...Object.entries(contexts).flatMap(([child, group]) =>
      flatten(group, [component, child]).map((row) => ({ ...row, category: `${child} in ${component}` })),
    ),
  ]

  // Group by category, preserving insertion order
  const grouped: Record<string, TokenRow[]> = {}
  for (const row of rows) {
    if (!grouped[row.category]) grouped[row.category] = []
    grouped[row.category].push(row)
  }

  const totalCount = rows.length
  const catCount   = Object.keys(grouped).length

  return (
    <div className="mt-4 space-y-6">
      <p className="text-sm text-muted-foreground">
        {totalCount} CSS variable{totalCount !== 1 ? 's' : ''} in {catCount} categories.
      </p>

      {Object.entries(grouped).map(([category, catRows]) => (
        <div key={category}>
          {/* Category heading */}
          <h4 className="mb-2 text-sm font-semibold capitalize tracking-tight text-foreground">
            {category}
          </h4>

          {/* Token table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-3 py-2 text-left text-xs font-medium text-muted-foreground w-[38%]">
                    CSS Variable
                  </th>
                  <th className="px-3 py-2 text-left text-xs font-medium text-muted-foreground w-[38%]">
                    Value
                  </th>
                  <th className="px-3 py-2 text-left text-xs font-medium text-muted-foreground">
                    Description
                  </th>
                </tr>
              </thead>
              <tbody>
                {catRows.map((row) => (
                  <tr
                    key={row.cssVar}
                    className="border-b border-border/60 last:border-0"
                  >
                    <td className="px-3 py-2 align-top">
                      <code className="text-[12px] font-mono text-foreground">
                        {row.cssVar}
                      </code>
                    </td>
                    <td className="px-3 py-2 align-top font-mono">
                      <ValueCell value={row.value} />
                    </td>
                    <td className="px-3 py-2 align-top text-xs text-muted-foreground">
                      {row.description ?? '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  )
}
