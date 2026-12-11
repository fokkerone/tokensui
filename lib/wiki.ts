import { existsSync, readFileSync } from 'fs'
import { join } from 'path'

// Data is produced by scripts/build-wiki.mjs (runs in `predev` and `build`)
const GENERATED_DIR = join(process.cwd(), 'wiki/generated')

export interface WikiIndexEntry {
  slug: string
  title: string
  description: string
  libraries: string[]
  lastChange: string | null
  changes: number
  tokens: number
  examples: number
}

export interface WikiCommit {
  hash: string
  date: string
  author: string
  subject: string
}

export interface WikiVariantGroup {
  name: string
  file: string
  variants: { name: string; options: string[] }[]
  defaults: Record<string, string>
}

export interface WikiToken {
  name: string
  type: string
  value: string
  description: string
}

export interface WikiDoc {
  file: string
  library: string
  title: string
  description: string
  href: string
  markdown: string
}

export interface WikiCodeFile {
  file: string
  code: string
}

export interface WikiEntry extends Omit<WikiIndexEntry, 'changes' | 'tokens' | 'examples'> {
  api: {
    exports: { file: string; exports: string[] }[]
    variants: WikiVariantGroup[]
  }
  tokens: WikiToken[]
  docs: WikiDoc[]
  examples: (WikiCodeFile & { library: string; name: string })[]
  source: (WikiCodeFile & { language: string })[]
  history: WikiCommit[]
}

const readJson = <T>(file: string): T | null => {
  const path = join(GENERATED_DIR, file)
  return existsSync(path) ? (JSON.parse(readFileSync(path, 'utf-8')) as T) : null
}

export const getWikiIndex = (): WikiIndexEntry[] => readJson<WikiIndexEntry[]>('index.json') ?? []

export const getWikiEntry = (slug: string): WikiEntry | null =>
  /^[\w-]+$/.test(slug) ? readJson<WikiEntry>(`${slug}.json`) : null
