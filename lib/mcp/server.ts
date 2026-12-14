import { ResourceTemplate, type McpServer } from '@modelcontextprotocol/server'
import { z } from 'zod'
import {
  COMPONENT_SECTIONS,
  DESIGN_SECTIONS,
  getComponent,
  getComponentTokens,
  getDesignSystem,
  getExamples,
  getInstall,
  getTheme,
  listComponents,
  listThemes,
  loadIndex,
  searchDocs,
  searchTokens,
} from './data'

export const SERVER_INSTRUCTIONS = `Token UI (https://toui.dev) is a React component library on Base UI whose styling is driven by design tokens (CSS custom properties).
Start with get_design_system (section "guide") to learn the token grammar, the public/private token model, cascade layers and themes.
Then use list_components, get_component and get_component_tokens for a component, get_examples for code, list_themes/get_theme for themes and search_docs/search_tokens to find things.
All data is read-only and matches the deployed build. Colours are oklch.`

const text = (t: string) => ({ content: [{ type: 'text' as const, text: t }] })
const readOnly = { readOnlyHint: true, openWorldHint: false } as const

const tokenFilter = {
  part: z.string().optional().describe('Part (data-slot without component prefix), e.g. "header", "menu-button"'),
  variant: z.string().optional().describe('CVA variant, e.g. "outline", "primary"'),
  property: z.string().optional().describe('Property from the grammar, e.g. "bg", "fg", "height", "radius", "ring"'),
  state: z.string().optional().describe('State, e.g. "hover", "active", "focus", "disabled"; "none" for tokens without state'),
  size: z.string().optional().describe('Size step: 2xs, xs, sm, md, lg, xl, 2xl'),
}

export function registerToui(server: McpServer) {
  const index = loadIndex()
  const slugs = index.components.map(c => c.slug)
  const themes = index.themes.map(t => t.name)

  // ─── Tools ────────────────────────────────────────────────────────────────

  server.registerTool(
    'list_components',
    {
      title: 'List components',
      description: 'Lists all Token UI components with description, token and example counts, parts and install command.',
      inputSchema: z.object({ query: z.string().optional().describe('Filter by name or description') }),
      annotations: readOnly,
    },
    async ({ query }) => text(listComponents(index, query)),
  )

  server.registerTool(
    'get_component',
    {
      title: 'Get component',
      description:
        'Wiki entry of one component: overview, API (exports, CVA variants, parts), tokens, documentation and installation. Examples, source and history only when requested in sections.',
      inputSchema: z.object({
        name: z.string().describe('Component name, e.g. "button", "sidebar", "@toui/card-base"'),
        sections: z
          .array(z.enum(COMPONENT_SECTIONS))
          .optional()
          .describe('Default: overview, api, tokens, docs, install'),
      }),
      annotations: readOnly,
    },
    async ({ name, sections }) => text(getComponent(index, name, sections)),
  )

  server.registerTool(
    'get_component_tokens',
    {
      title: 'Get component tokens',
      description:
        'Design tokens of one component, parsed by the grammar --{comp}[-{part}][-{variant}]-{property}[-{state}][-{size}], with light/dark defaults and descriptions. Filterable. Format "css" gives an override template.',
      inputSchema: z.object({
        name: z.string().describe('Component name'),
        ...tokenFilter,
        format: z.enum(['markdown', 'json', 'css']).optional(),
      }),
      annotations: readOnly,
    },
    async ({ name, format, ...filter }) => text(getComponentTokens(index, name, filter, format)),
  )

  server.registerTool(
    'search_tokens',
    {
      title: 'Search tokens',
      description:
        'Finds tokens across all components (and global tokens for text queries), e.g. every focus ring: property "ring", or every hover background: property "bg", state "hover".',
      inputSchema: z.object({
        query: z.string().optional().describe('Text in token name, value or description'),
        component: z.string().optional(),
        ...tokenFilter,
        limit: z.number().int().min(1).max(500).optional(),
      }),
      annotations: readOnly,
    },
    async args => text(searchTokens(index, args)),
  )

  server.registerTool(
    'get_design_system',
    {
      title: 'Get design system',
      description:
        'The design system: "guide" explains tiers, naming grammar, public/private tokens, layers, styling rule and themes. Other sections list global tokens (light/dark): colors, scales, radii, typography, shadows, effects, motion, palette, or all.',
      inputSchema: z.object({ section: z.enum(DESIGN_SECTIONS).optional().describe('Default: guide') }),
      annotations: readOnly,
    },
    async ({ section }) => text(getDesignSystem(index, section)),
  )

  server.registerTool(
    'list_themes',
    {
      title: 'List themes',
      description: 'Lists the built-in themes with what they override.',
      inputSchema: z.object({}),
      annotations: readOnly,
    },
    async () => text(listThemes(index)),
  )

  server.registerTool(
    'get_theme',
    {
      title: 'Get theme',
      description:
        'One theme: global, component and context overrides (light/dark). Format "json" is the source in tokens/themes, "css" the generated file.',
      inputSchema: z.object({
        name: z.string().describe(`One of: ${themes.join(', ')}`),
        format: z.enum(['markdown', 'json', 'css']).optional(),
      }),
      annotations: readOnly,
    },
    async ({ name, format }) => text(getTheme(index, name, format)),
  )

  server.registerTool(
    'get_examples',
    {
      title: 'Get examples',
      description: 'Lists the examples of a component, or returns the code of one ("*" for all).',
      inputSchema: z.object({
        name: z.string().describe('Component name'),
        example: z.string().optional().describe('Example name, or "*"'),
      }),
      annotations: readOnly,
    },
    async ({ name, example }) => text(getExamples(index, name, example)),
  )

  server.registerTool(
    'search_docs',
    {
      title: 'Search docs',
      description: 'Full-text search over component docs, getting-started guides and the design system guide.',
      inputSchema: z.object({
        query: z.string().describe('All words must occur'),
        limit: z.number().int().min(1).max(30).optional(),
      }),
      annotations: readOnly,
    },
    async ({ query, limit }) => text(searchDocs(index, query, limit)),
  )

  server.registerTool(
    'get_install',
    {
      title: 'Get install',
      description: 'shadcn CLI command, dependencies and files for installing a component and its examples.',
      inputSchema: z.object({ name: z.string().describe('Component name') }),
      annotations: readOnly,
    },
    async ({ name }) => text(getInstall(index, name)),
  )

  server.registerTool(
    'get_llms_txt',
    {
      title: 'Get llms.txt',
      description: 'The site llms.txt (all docs pages) or the wiki llms.txt (one entry per component).',
      inputSchema: z.object({ which: z.enum(['site', 'wiki']).optional().describe('Default: site') }),
      annotations: readOnly,
    },
    async ({ which }) => text(index.llms[which ?? 'site']),
  )

  // ─── Resources ────────────────────────────────────────────────────────────

  const md = (uri: URL, body: string) => ({ contents: [{ uri: uri.href, mimeType: 'text/markdown', text: body }] })
  const complete = (list: string[]) => (value: string) => list.filter(x => x.startsWith(value))

  server.registerResource(
    'design-system',
    'toui://design-system',
    { title: 'Design system guide', mimeType: 'text/markdown' },
    async uri => md(uri, getDesignSystem(index, 'guide')),
  )

  server.registerResource(
    'llms-txt',
    'toui://llms.txt',
    { title: 'llms.txt', mimeType: 'text/markdown' },
    async uri => md(uri, index.llms.site),
  )

  server.registerResource(
    'wiki',
    new ResourceTemplate('toui://wiki/{slug}', {
      list: async () => ({
        resources: index.components.map(c => ({ uri: `toui://wiki/${c.slug}`, name: c.title, mimeType: 'text/markdown' })),
      }),
      complete: { slug: complete(slugs) },
    }),
    { title: 'Component wiki entry', mimeType: 'text/markdown' },
    async (uri, { slug }) => md(uri, getComponent(index, String(slug), ['overview', 'api', 'tokens', 'docs', 'examples', 'install'])),
  )

  server.registerResource(
    'tokens',
    new ResourceTemplate('toui://tokens/{slug}', {
      list: async () => ({
        resources: index.components
          .filter(c => c.tokens.length)
          .map(c => ({ uri: `toui://tokens/${c.slug}`, name: `${c.title} tokens`, mimeType: 'text/markdown' })),
      }),
      complete: { slug: complete(slugs) },
    }),
    { title: 'Component tokens', mimeType: 'text/markdown' },
    async (uri, { slug }) => md(uri, getComponentTokens(index, String(slug))),
  )

  server.registerResource(
    'theme',
    new ResourceTemplate('toui://themes/{name}', {
      list: async () => ({
        resources: index.themes.map(t => ({ uri: `toui://themes/${t.name}`, name: `Theme ${t.name}`, mimeType: 'text/markdown' })),
      }),
      complete: { name: complete(themes) },
    }),
    { title: 'Theme', mimeType: 'text/markdown' },
    async (uri, { name }) => md(uri, getTheme(index, String(name))),
  )

  // ─── Prompts ──────────────────────────────────────────────────────────────

  const user = (body: string) => ({ messages: [{ role: 'user' as const, content: { type: 'text' as const, text: body } }] })
  const guide = getDesignSystem(index, 'guide')

  server.registerPrompt(
    'document-component',
    {
      title: 'Document a component',
      description: 'Write a documentation page for a component from its real API, tokens and examples.',
      argsSchema: z.object({ component: z.string() }),
    },
    ({ component }) =>
      user(
        `Write an English documentation page (MDX for content/docs/(components)/<name>/index.mdx) for the Token UI component below. Cover purpose, anatomy (parts), variants and sizes, accessibility, theming with its tokens (group by part, variant and state; show one override example) and usage examples. Only use props, variants and tokens that exist in the data.\n\n${guide}\n\n---\n\n${getComponent(index, component, ['overview', 'api', 'tokens', 'docs', 'examples', 'install'])}`,
      ),
  )

  server.registerPrompt(
    'write-usage-example',
    {
      title: 'Write a usage example',
      description: 'Write an example for a component in a concrete use case.',
      argsSchema: z.object({ component: z.string(), useCase: z.string() }),
    },
    ({ component, useCase }) =>
      user(
        `Write a Token UI example (registry/default/components/<name>/<example>.tsx style) for this use case: ${useCase}\nFollow the existing examples' imports and style. Customise appearance only through the public tokens listed, never through --c-* variables or hard colour classes.\n\n${getComponent(index, component, ['api', 'tokens', 'examples'])}`,
      ),
  )

  server.registerPrompt(
    'explain-tokens',
    {
      title: 'Explain tokens',
      description: 'Explain how a component is themed through its tokens.',
      argsSchema: z.object({ component: z.string() }),
    },
    ({ component }) =>
      user(
        `Explain how to theme this Token UI component. Group the tokens by part, variant and state, say which semantic tokens they default to, and give CSS override examples (global, scoped to a slot, one instance).\n\n${guide}\n\n---\n\n${getComponentTokens(index, component)}`,
      ),
  )

  server.registerPrompt(
    'draft-theme',
    {
      title: 'Draft a theme',
      description: 'Draft a new theme as tokens/themes/<name>.json.',
      argsSchema: z.object({ name: z.string(), description: z.string().describe('Mood, brand colour, shape') }),
    },
    ({ name, description }) =>
      user(
        `Draft a Token UI theme "${name}" as tokens/themes/${name}.json: ${description}\nUse the same structure as the existing theme below (top-level semantic overrides, optional "comp" and "context"), oklch colours, and dark values in $extensions.mode.dark. Check contrast of every foreground/background pair.\n\n${guide}\n\n---\n\n${getDesignSystem(index, 'colors')}\n\n---\n\nExisting theme (rose):\n\n\`\`\`json\n${getTheme(index, 'rose', 'json')}\n\`\`\``,
      ),
  )
}
