import { readFileSync, readdirSync } from 'fs'
import path from 'path'
import { TokensPageClient } from './tokens-page-client'
import { TokensManager } from './tokens-manager'
import type { TokenEntry, TokenSet } from './types'
import { buildTokenGraph } from '@/lib/token-graph'

// ─── DTCG token traversal ────────────────────────────────────────────────────

function traverse(
  obj: Record<string, unknown>,
  pathParts: string[],
  group: string,
  set: TokenSet,
  subset: string,
  sourceFile: string,
  entries: TokenEntry[],
) {
  if ('$value' in obj) {
    const cssVar = pathParts.join('-')
    const darkValue = (
      obj.$extensions as { mode?: { dark?: string } } | undefined
    )?.mode?.dark
    const isPalette = subset === 'palette'
    entries.push({
      cssVar,
      type: (obj.$type as string) ?? 'unknown',
      value: obj.$value as string,
      darkValue,
      group,
      set,
      subset,
      sourceFile,
      scale: isPalette
        ? pathParts.slice(0, -1).join('-') || pathParts[0]
        : undefined,
      step:
        isPalette && pathParts.length > 1
          ? pathParts[pathParts.length - 1]
          : undefined,
    })
    return
  }

  for (const [key, val] of Object.entries(obj)) {
    if (key.startsWith('$') || typeof val !== 'object' || val === null) continue
    traverse(
      val as Record<string, unknown>,
      [...pathParts, key],
      group,
      set,
      subset,
      sourceFile,
      entries,
    )
  }
}

function loadGroup(
  filePath: string,
  group: string,
  set: TokenSet,
  subset: string,
  sourceFile: string,
): TokenEntry[] {
  const entries: TokenEntry[] = []
  const raw = JSON.parse(readFileSync(filePath, 'utf-8'))
  traverse(raw, [], group, set, subset, sourceFile, entries)
  return entries
}

function loadTokens(): TokenEntry[] {
  const root = path.join(process.cwd(), 'tokens')
  const entries: TokenEntry[] = []

  // ── Base: root-level *.json files (tailwind primitives + semantic roots) ──
  const rootOrder = [
    'colors', 'spacing', 'sizes', 'breakpoints',
    'typography', 'shadows', 'motion', 'effects', 'palette',
  ]
  const rootFiles = readdirSync(root)
    .filter(f => f.endsWith('.json'))
    .sort((a, b) => {
      const ai = rootOrder.indexOf(a.replace('.json', ''))
      const bi = rootOrder.indexOf(b.replace('.json', ''))
      return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi)
    })
  for (const file of rootFiles) {
    const subset = file.replace('.json', '')
    entries.push(...loadGroup(path.join(root, file), subset, 'base', subset, file))
  }

  // ── Base: tokens/base/*.json ──
  const baseDir = path.join(root, 'base')
  for (const file of readdirSync(baseDir).filter(f => f.endsWith('.json'))) {
    const subset = file.replace('.json', '')
    entries.push(...loadGroup(path.join(baseDir, file), `base/${subset}`, 'base', subset, `base/${file}`))
  }

  // ── Semantic: tokens/semantic/*.json ──
  const semanticDir = path.join(root, 'semantic')
  for (const file of readdirSync(semanticDir).filter(f => f.endsWith('.json'))) {
    const subset = file.replace('.json', '')
    entries.push(...loadGroup(path.join(semanticDir, file), `semantic/${subset}`, 'semantic', subset, `semantic/${file}`))
  }

  // ── Component: tokens/components/*.json ──
  const componentsDir = path.join(root, 'components')
  for (const file of readdirSync(componentsDir).filter(f => f.endsWith('.json')).sort()) {
    const subset = file.replace('.json', '')
    entries.push(...loadGroup(path.join(componentsDir, file), `component/${subset}`, 'component', subset, `components/${file}`))
  }

  // ── Theme: tokens/themes/*.json ──
  const themesDir = path.join(root, 'themes')
  for (const file of readdirSync(themesDir).filter(f => f.endsWith('.json'))) {
    const subset = file.replace('.json', '')
    entries.push(...loadGroup(path.join(themesDir, file), `theme/${subset}`, 'theme', subset, `themes/${file}`))
  }
  // tokens/themes/default/
  const defaultThemeDir = path.join(themesDir, 'default')
  for (const file of readdirSync(defaultThemeDir).filter(f => f.endsWith('.json'))) {
    const mode = file.replace('.json', '')
    const subset = `default-${mode}`
    entries.push(...loadGroup(path.join(defaultThemeDir, file), `theme/${subset}`, 'theme', subset, `themes/default/${file}`))
  }

  return entries
}

// ─── Page ────────────────────────────────────────────────────────────────────

export const metadata = { title: 'Design Tokens' }

export default function TokensPage() {
  const tokens = loadTokens()
  const tokenGraph = buildTokenGraph()

  return (
    <div className="flex flex-col h-[calc(100svh-6rem)] px-4 sm:px-6 lg:px-8 pt-6 pb-4 overflow-hidden">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Design Tokens
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {tokens.length} tokens across 4 sets
          </p>
        </div>
        <TokensPageClient />
      </div>

      <TokensManager initialTokens={tokens} tokenGraph={tokenGraph} />
    </div>
  )
}
