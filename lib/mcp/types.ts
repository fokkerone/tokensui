// Shape of lib/mcp/index.generated.json (written by scripts/build-mcp-index.mjs)

export type ComponentToken = {
  name: string
  private: string
  type: string
  value: string
  dark: string | null
  description: string
  part: string | null
  variant: string | null
  qualifier: string | null
  property: string | null
  states: string[]
  size: string | null
  inGrammar: boolean
}

export type ContextToken = {
  child: string
  name: string
  sets: string
  type: string
  value: string
  dark: string | null
  description: string
}

export type CvaVariants = {
  name: string
  file: string
  variants: { name: string; options: string[] }[]
  defaults: Record<string, string>
}

export type Component = {
  slug: string
  title: string
  description: string
  category: string
  href: string
  wiki: string
  lastChange: string | null
  api: { exports: { file: string; exports: string[] }[]; variants: CvaVariants[] }
  parts: (string | Record<string, string>)[]
  tokens: ComponentToken[]
  contexts: ContextToken[]
  docs: { title: string; href: string; library: string; markdown: string }[]
  examples: { name: string; file: string; code: string }[]
  source: { file: string; language: string; code: string }[]
  history: { date: string; subject: string; hash: string }[]
  install: {
    command: string
    url: string
    dependencies: string[]
    registryDependencies: string[]
    files: string[]
    examples: string[]
  } | null
}

export type GlobalToken = {
  name: string
  group: string
  type: string
  value: string
  dark: string | null
  description: string
}

type ThemeValue = { name: string; value: string; dark: string | null }

export type Theme = {
  name: string
  description: string
  apply: string
  overrides: ThemeValue[]
  componentOverrides: ThemeValue[]
  contexts: (ThemeValue & { slot: string })[]
  json: Record<string, unknown>
  css: string
}

export type Guide = { slug: string; href: string; title: string; description: string; markdown: string }

export type McpIndex = {
  generatedAt: string
  commit: string | null
  site: string
  designSystem: string
  components: Component[]
  globalTokens: GlobalToken[]
  themes: Theme[]
  guides: Guide[]
  llms: { site: string; wiki: string }
}
