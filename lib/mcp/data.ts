import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Component, ComponentToken, ContextToken, GlobalToken, McpIndex, Theme } from './types'

let cached: McpIndex | null = null

// Read at runtime instead of imported, so TypeScript does not infer a type for ~3 MB of JSON.
// next.config.mjs adds the file to the route's output trace.
export const loadIndex = (): McpIndex => {
  cached ??= JSON.parse(readFileSync(join(process.cwd(), 'lib/mcp/index.generated.json'), 'utf-8')) as McpIndex
  return cached
}

// ─── Lookup ──────────────────────────────────────────────────────────────────

export const normalizeName = (name: string) =>
  name
    .trim()
    .toLowerCase()
    .replace(/^@toui\//, '')
    .replace(/\.json$/, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-(base|radix|variants)$/, '')

export const findComponent = (index: McpIndex, name: string): Component | undefined => {
  const slug = normalizeName(name)
  return index.components.find(c => c.slug === slug || c.title.toLowerCase() === slug.replace(/-/g, ' '))
}

const distance = (a: string, b: string) => {
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    const row = [i]
    for (let j = 1; j <= b.length; j++) row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
    prev = row
  }
  return prev[b.length]
}

const suggest = (candidates: string[], name: string) => {
  const q = normalizeName(name)
  const hits = candidates.filter(c => c.includes(q) || q.includes(c) || distance(c, q) <= 2).slice(0, 5)
  return hits.length ? ` Did you mean: ${hits.join(', ')}?` : ''
}

export const notFound = (index: McpIndex, name: string) =>
  `No component "${name}".${suggest(
    index.components.map(c => c.slug),
    name,
  )} Use list_components to see all names.`

// ─── Markdown helpers ────────────────────────────────────────────────────────

const cell = (s: string | null | undefined) => (s ? String(s).replace(/\|/g, '\\|').replace(/\n/g, ' ') : '')

const code = (s: string | null | undefined) => (s ? `\`${cell(s)}\`` : '')

const fence = (lang: string, body: string) => {
  const ticks = body.includes('```') ? '````' : '```'
  return `${ticks}${lang}\n${body.trimEnd()}\n${ticks}`
}

const table = (head: string[], rows: string[][]) =>
  [`| ${head.join(' | ')} |`, `| ${head.map(() => '---').join(' | ')} |`, ...rows.map(r => `| ${r.join(' | ')} |`)].join(
    '\n',
  )

export const tokenTable = (tokens: ComponentToken[]) =>
  table(
    ['Token', 'Default', 'Dark', 'Part', 'Variant', 'Property', 'State', 'Size', 'Description'],
    tokens.map(t => [
      code(t.name),
      code(t.value),
      code(t.dark),
      cell(t.part ?? t.qualifier),
      cell(t.variant),
      cell(t.property),
      cell(t.states.join(', ')),
      cell(t.size),
      cell(t.description),
    ]),
  )

const contextTable = (tokens: ContextToken[]) =>
  table(
    ['Token', 'Child', 'Sets', 'Default', 'Description'],
    tokens.map(t => [code(t.name), cell(t.child), code(t.sets), code(t.value), cell(t.description)]),
  )

const globalTable = (tokens: GlobalToken[]) =>
  table(
    ['Token', 'Light', 'Dark', 'Description'],
    tokens.map(t => [code(t.name), code(t.value), code(t.dark), cell(t.description)]),
  )

const variantsSummary = (c: Component) =>
  c.api.variants
    .map(v =>
      [
        `- \`${v.name}\` (${v.file})`,
        ...v.variants.map(x => `  - \`${x.name}\`: ${x.options.map(o => `\`${o}\``).join(', ')}${v.defaults[x.name] ? ` (default \`${v.defaults[x.name]}\`)` : ''}`),
      ].join('\n'),
    )
    .join('\n')

const partNames = (c: Component) => c.parts.map(p => (typeof p === 'string' ? p : Object.entries(p).map(([slot, prefix]) => `${slot} (tokens: ${prefix})`).join(', ')))

// ─── Components ──────────────────────────────────────────────────────────────

export const listComponents = (index: McpIndex, query?: string) => {
  const q = query?.trim().toLowerCase()
  const items = index.components.filter(
    c => !q || c.slug.includes(q) || c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q),
  )
  if (!items.length) return `No component matches "${query}".`
  return [
    `${items.length} of ${index.components.length} components (build ${index.commit ?? 'local'}, ${index.generatedAt.slice(0, 10)}).`,
    '',
    table(
      ['Name', 'Description', 'Tokens', 'Examples', 'Parts', 'Install'],
      items.map(c => [
        code(c.slug),
        cell(c.description),
        String(c.tokens.length),
        String(c.examples.length),
        cell(partNames(c).join(', ')),
        code(c.install?.command),
      ]),
    ),
  ].join('\n')
}

export const COMPONENT_SECTIONS = ['overview', 'api', 'tokens', 'docs', 'examples', 'source', 'history', 'install'] as const
export type ComponentSection = (typeof COMPONENT_SECTIONS)[number]

export const getComponent = (
  index: McpIndex,
  name: string,
  sections: readonly ComponentSection[] = ['overview', 'api', 'tokens', 'docs', 'install'],
) => {
  const c = findComponent(index, name)
  if (!c) return notFound(index, name)
  const want = new Set(sections)
  const out: string[] = [`# ${c.title}`, '']

  if (want.has('overview')) {
    out.push(
      c.description,
      '',
      `- Docs: ${c.href}`,
      `- Wiki: ${c.wiki}`,
      `- Last change: ${c.lastChange ?? 'unknown'}`,
      `- Tokens: ${c.tokens.length}${c.contexts.length ? `, context tokens: ${c.contexts.length}` : ''}`,
      `- Examples: ${c.examples.map(e => e.name).join(', ') || 'none'}`,
      '',
    )
  }
  if (want.has('api')) {
    out.push('## API', '')
    for (const f of c.api.exports) out.push(`- \`${f.file}\`: ${f.exports.map(e => `\`${e}\``).join(', ')}`)
    if (c.api.variants.length) out.push('', '### Variants', '', variantsSummary(c))
    if (c.parts.length) out.push('', `### Parts (data-slot without prefix)`, '', partNames(c).join(', '))
    out.push('')
  }
  if (want.has('tokens')) {
    out.push('## Tokens', '')
    if (c.tokens.length) {
      out.push(
        `Set the public token (first column) to override. The component reads the private \`--c-*\` copy, e.g. \`${c.tokens[0].private}\`.`,
        '',
        tokenTable(c.tokens),
      )
    } else out.push('_No component tokens._')
    if (c.contexts.length) out.push('', '### Context tokens (restyle child components inside this one)', '', contextTable(c.contexts))
    out.push('')
  }
  if (want.has('docs')) {
    for (const d of c.docs) out.push(`## Documentation (${d.library}): ${d.href}`, '', d.markdown, '')
  }
  if (want.has('examples')) {
    out.push('## Examples', '')
    for (const e of c.examples) out.push(`### ${e.name}`, '', `\`${e.file}\``, '', fence('tsx', e.code), '')
  }
  if (want.has('source')) {
    out.push('## Source', '')
    for (const s of c.source) out.push(`### ${s.file}`, '', fence(s.language, s.code), '')
  }
  if (want.has('history')) {
    out.push('## History', '', ...c.history.map(h => `- ${h.date} ${h.hash} ${h.subject}`), '')
  }
  if (want.has('install')) out.push('## Installation', '', installText(c), '')
  return out.join('\n').trimEnd()
}

const installText = (c: Component) => {
  if (!c.install) return `${c.title} is not published in the registry.`
  const i = c.install
  return [
    fence('bash', i.command),
    '',
    `- Registry item: ${i.url}`,
    `- npm dependencies: ${i.dependencies.join(', ') || 'none'}`,
    `- Registry dependencies: ${i.registryDependencies.join(', ') || 'none'}`,
    `- Files: ${i.files.map(f => `\`${f}\``).join(', ')}`,
    '- Needs the global token layer (`tokens.css`, `tokens.theme.css`, layer order) in globals.css, see get_design_system section "guide".',
    ...(i.examples.length ? ['', 'Examples can be installed too:', '', fence('bash', i.examples.join('\n'))] : []),
  ].join('\n')
}

export const getInstall = (index: McpIndex, name: string) => {
  const c = findComponent(index, name)
  return c ? `# Install ${c.title}\n\n${installText(c)}` : notFound(index, name)
}

// ─── Tokens ──────────────────────────────────────────────────────────────────

export type TokenFilter = {
  part?: string
  variant?: string
  property?: string
  state?: string
  size?: string
}

const matches = (t: ComponentToken, f: TokenFilter) =>
  (!f.part || t.part === f.part || t.qualifier === f.part || (t.qualifier ?? '').startsWith(`${f.part}-`)) &&
  (!f.variant || t.variant === f.variant) &&
  (!f.property || t.property === f.property) &&
  (!f.state || (f.state === 'none' ? t.states.length === 0 : t.states.includes(f.state))) &&
  (!f.size || t.size === f.size)

export const getComponentTokens = (index: McpIndex, name: string, filter: TokenFilter = {}, format: 'markdown' | 'json' | 'css' = 'markdown') => {
  const c = findComponent(index, name)
  if (!c) return notFound(index, name)
  const tokens = c.tokens.filter(t => matches(t, filter))
  if (format === 'json') return JSON.stringify({ component: c.slug, tokens, contexts: c.contexts }, null, 2)
  if (format === 'css') {
    return [
      `/* ${c.title}: public tokens with their defaults. Uncomment and change to override. */`,
      ':root {',
      ...tokens.map(t => `  /* ${t.name}: ${t.value}; */${t.description ? ` /* ${t.description} */` : ''}`),
      '}',
    ].join('\n')
  }
  const filters = Object.entries(filter).filter(([, v]) => v)
  return [
    `# ${c.title} tokens`,
    '',
    `${tokens.length} of ${c.tokens.length} tokens${filters.length ? ` (filter: ${filters.map(([k, v]) => `${k}=${v}`).join(', ')})` : ''}.`,
    'Grammar: `--{comp}[-{part}][-{variant}]-{property}[-{state}][-{size}]`. "Part" shows the declared part or the unparsed qualifier.',
    '',
    tokens.length ? tokenTable(tokens) : '_No tokens match._',
    ...(c.contexts.length && !filters.length ? ['', '## Context tokens', '', contextTable(c.contexts)] : []),
  ].join('\n')
}

export const searchTokens = (
  index: McpIndex,
  { query, component, limit = 100, ...filter }: TokenFilter & { query?: string; component?: string; limit?: number },
) => {
  const q = query?.trim().toLowerCase()
  const comps = component ? index.components.filter(c => c.slug === normalizeName(component)) : index.components
  const hits = comps.flatMap(c =>
    c.tokens
      .filter(t => matches(t, filter))
      .filter(t => !q || t.name.includes(q) || t.value.toLowerCase().includes(q) || t.description.toLowerCase().includes(q))
      .map(t => ({ ...t, component: c.slug })),
  )
  const globals = component
    ? []
    : index.globalTokens.filter(
        t => q && !Object.values(filter).some(Boolean) && (t.name.includes(q) || t.description.toLowerCase().includes(q)),
      )
  if (!hits.length && !globals.length) return 'No tokens match.'
  const shown = hits.slice(0, limit)
  return [
    `${hits.length} component tokens${hits.length > limit ? ` (showing ${limit})` : ''}, ${globals.length} global tokens.`,
    '',
    ...(shown.length
      ? [
          table(
            ['Component', 'Token', 'Default', 'Property', 'State', 'Size', 'Description'],
            shown.map(t => [
              code(t.component),
              code(t.name),
              code(t.value),
              cell(t.property),
              cell(t.states.join(', ')),
              cell(t.size),
              cell(t.description),
            ]),
          ),
        ]
      : []),
    ...(globals.length ? ['', '## Global tokens', '', globalTable(globals.slice(0, limit))] : []),
  ].join('\n')
}

// ─── Design system ───────────────────────────────────────────────────────────

export const DESIGN_SECTIONS = ['guide', 'colors', 'scales', 'radii', 'typography', 'shadows', 'effects', 'motion', 'palette', 'all'] as const
export type DesignSection = (typeof DESIGN_SECTIONS)[number]

const GROUPS: Record<Exclude<DesignSection, 'guide' | 'all'>, string[]> = {
  colors: ['semantic/colors'],
  scales: ['semantic/scale', 'semantic/borders'],
  radii: ['semantic/radii'],
  typography: ['semantic/typography', 'base/brand'],
  shadows: ['semantic/shadows'],
  effects: ['semantic/effects'],
  motion: ['base/motion'],
  palette: ['base/palette'],
}

export const getDesignSystem = (index: McpIndex, section: DesignSection = 'guide') => {
  if (section === 'guide') return index.designSystem
  const sections = section === 'all' ? (Object.keys(GROUPS) as (keyof typeof GROUPS)[]) : [section]
  const body = sections.map(s => {
    const tokens = index.globalTokens.filter(t => GROUPS[s].includes(t.group))
    return `## ${s[0].toUpperCase()}${s.slice(1)} (${tokens.length})\n\n${globalTable(tokens)}`
  })
  return [section === 'all' ? index.designSystem : `# Global tokens: ${section}`, '', ...body].join('\n\n')
}

// ─── Themes ──────────────────────────────────────────────────────────────────

const themeSummary = (t: Theme) => `- \`${t.name}\`: ${t.description} (${t.overrides.length} global, ${t.componentOverrides.length} component, ${t.contexts.length} context overrides)`

export const listThemes = (index: McpIndex) =>
  [
    `# Themes (${index.themes.length})`,
    '',
    'Apply with `<html data-theme="name">`; dark mode adds `.dark`. Source: `tokens/themes/<name>.json`.',
    '',
    ...index.themes.map(themeSummary),
  ].join('\n')

export const getTheme = (index: McpIndex, name: string, format: 'markdown' | 'json' | 'css' = 'markdown') => {
  const t = index.themes.find(x => x.name === name.trim().toLowerCase())
  if (!t) return `No theme "${name}". Themes: ${index.themes.map(x => x.name).join(', ')}.`
  if (format === 'json') return JSON.stringify(t.json, null, 2)
  if (format === 'css') return t.css || '/* The default theme has no override file; see get_design_system. */'
  const rows = (list: Theme['overrides']) =>
    table(
      ['Token', 'Light', 'Dark'],
      list.map(v => [code(v.name), code(v.value), code(v.dark)]),
    )
  return [
    `# Theme: ${t.name}`,
    '',
    t.description,
    '',
    `Apply: \`${t.apply}\``,
    ...(t.name === 'default'
      ? ['', 'The default theme is the semantic layer itself. Use get_design_system with section "colors" or "scales".']
      : []),
    ...(t.overrides.length ? ['', '## Global overrides', '', rows(t.overrides)] : []),
    ...(t.componentOverrides.length ? ['', '## Component overrides (`comp`)', '', rows(t.componentOverrides)] : []),
    ...(t.contexts.length
      ? [
          '',
          '## Context overrides (`context`)',
          '',
          table(
            ['Inside slot', 'Token', 'Value'],
            t.contexts.map(v => [code(`[data-slot='${v.slot}']`), code(v.name), code(v.value)]),
          ),
        ]
      : []),
  ].join('\n')
}

// ─── Examples ────────────────────────────────────────────────────────────────

export const getExamples = (index: McpIndex, name: string, example?: string) => {
  const c = findComponent(index, name)
  if (!c) return notFound(index, name)
  if (!example) {
    return [
      `# ${c.title} examples (${c.examples.length})`,
      '',
      ...c.examples.map(e => `- \`${e.name}\` (${e.file})`),
      '',
      'Pass `example` to get the code, or `example: "*"` for all.',
    ].join('\n')
  }
  const list = example === '*' ? c.examples : c.examples.filter(e => e.name === example.trim())
  if (!list.length) return `No example "${example}" for ${c.slug}. Examples: ${c.examples.map(e => e.name).join(', ')}.`
  return list.map(e => `## ${c.slug}/${e.name}\n\n\`${e.file}\`\n\n${fence('tsx', e.code)}`).join('\n\n')
}

// ─── Docs search ─────────────────────────────────────────────────────────────

type Doc = { title: string; href: string; text: string }

const docsOf = (index: McpIndex): Doc[] => [
  { title: 'Design system guide', href: 'toui://design-system', text: index.designSystem },
  ...index.guides.map(g => ({ title: g.title, href: g.href, text: `${g.description}\n${g.markdown}` })),
  ...index.components.flatMap(c => [
    { title: c.title, href: c.href, text: `${c.description}\n${c.docs.map(d => d.markdown).join('\n')}` },
  ]),
]

const snippet = (text: string, term: string) => {
  const i = text.toLowerCase().indexOf(term)
  if (i < 0) return text.slice(0, 200).replace(/\s+/g, ' ')
  return `…${text.slice(Math.max(0, i - 120), i + 180).replace(/\s+/g, ' ')}…`
}

export const searchDocs = (index: McpIndex, query: string, limit = 8) => {
  const terms = query.toLowerCase().split(/\s+/).filter(t => t.length > 1)
  if (!terms.length) return 'Empty query.'
  const scored = docsOf(index)
    .map(d => {
      const text = d.text.toLowerCase()
      const title = d.title.toLowerCase()
      const counts = terms.map(t => text.split(t).length - 1 + (title.includes(t) ? 20 : 0))
      return { d, score: counts.every(n => n > 0) ? counts.reduce((a, b) => a + b, 0) : 0 }
    })
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
  if (!scored.length) return `Nothing found for "${query}".`
  return scored.map(({ d }) => `## ${d.title}\n${d.href}\n\n${snippet(d.text, terms[0])}`).join('\n\n')
}
