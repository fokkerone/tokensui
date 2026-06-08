import { readdirSync, readFileSync, existsSync } from 'fs'
import path from 'path'

export type NodeTier = 'base' | 'semantic' | 'component' | 'theme'
export type EdgeType = 'reference' | 'override'

// Extends Record<string, unknown> to satisfy @xyflow/react's Node data constraint
export interface TokenNode extends Record<string, unknown> {
  id: string
  cssVar: string      // '--badge-height-sm'
  value: string       // raw $value string
  tokenType: string   // 'dimension', 'color', 'fontFamily', etc.
  tier: NodeTier
  fileName: string    // source file name, e.g. 'badge', 'scale'
}

export interface TokenEdge {
  id: string
  /** Provider node — left side of LR layout */
  source: string
  /** Consumer node — right side of LR layout */
  target: string
  type: EdgeType
}

export interface TokenGraph {
  nodes: TokenNode[]
  edges: TokenEdge[]
  /** Sorted list of all unique $types present */
  tokenTypes: string[]
}

// ── Flatten DTCG tree into {path, value, type} triples ──────────────────────
function flatten(
  obj: Record<string, unknown>,
  pathParts: string[] = [],
): Array<{ path: string; value: string; type: string }> {
  if ('$value' in obj && typeof obj.$value === 'string') {
    return [{
      path:  pathParts.join('-'),
      value: obj.$value,
      type:  typeof obj.$type === 'string' ? obj.$type : 'unknown',
    }]
  }
  const results: Array<{ path: string; value: string; type: string }> = []
  for (const [key, val] of Object.entries(obj)) {
    if (key.startsWith('$') || typeof val !== 'object' || val === null) continue
    results.push(...flatten(val as Record<string, unknown>, [...pathParts, key]))
  }
  return results
}

// ── Extract all var(--name) references from a CSS value string ──────────────
function extractVarRefs(value: string): string[] {
  const matches = value.match(/var\((--[\w-]+)\)/g) ?? []
  return matches.map(m => m.slice(4, -1))   // strip 'var(' and ')'
}

// ── Semantic color keys that theme files can override ───────────────────────
const SEMANTIC_COLOR_KEYS = new Set([
  'primary', 'primary-foreground', 'secondary', 'secondary-foreground',
  'background', 'foreground', 'card', 'card-foreground',
  'popover', 'popover-foreground', 'muted', 'muted-foreground',
  'border', 'input', 'ring', 'destructive', 'destructive-foreground',
  'accent', 'accent-foreground', 'success', 'warning', 'info',
  'sidebar', 'sidebar-background', 'sidebar-foreground', 'sidebar-primary',
  'sidebar-primary-foreground', 'sidebar-ring', 'sidebar-border',
])

// ── Main graph builder ───────────────────────────────────────────────────────
export function buildTokenGraph(): TokenGraph {
  const cwd = process.cwd()

  const nodes: TokenNode[] = []
  // cssVar name → node id  (e.g. '--badge-radius' → 'component-badge--badge-radius')
  const varToNodeId = new Map<string, string>()

  const TIERS: Array<{ dir: string; tier: NodeTier }> = [
    { dir: 'tokens/base',       tier: 'base'      },
    { dir: 'tokens/semantic',   tier: 'semantic'  },
    { dir: 'tokens/components', tier: 'component' },
    { dir: 'tokens/themes',     tier: 'theme'     },
  ]

  // ── Phase 1: build one node per token ────────────────────────────────────
  for (const { dir, tier } of TIERS) {
    const dirPath = path.join(cwd, dir)
    if (!existsSync(dirPath)) continue

    const files = readdirSync(dirPath).filter(f => f.endsWith('.json')).sort()

    for (const file of files) {
      const fileName = file.replace('.json', '')
      const fileId   = `${tier}-${fileName}`

      try {
        const raw    = JSON.parse(readFileSync(path.join(dirPath, file), 'utf-8'))
        const tokens = flatten(raw)

        for (const t of tokens) {
          const cssVar = `--${t.path}`
          // Theme tokens share cssVar names with base/semantic/component.
          // Give them a unique id by prefixing with the fileId.
          const nodeId = tier === 'theme'
            ? `${fileId}${cssVar}`
            : cssVar

          // For non-theme tokens, register in the lookup map
          if (tier !== 'theme') {
            varToNodeId.set(cssVar, nodeId)
          }

          nodes.push({
            id:        nodeId,
            cssVar,
            value:     t.value,
            tokenType: t.type,
            tier,
            fileName,
          })
        }
      } catch {
        // skip malformed files
      }
    }
  }

  // ── Phase 2: reference edges ─────────────────────────────────────────────
  // Edge direction: provider → consumer  (LEFT to RIGHT in LR layout)
  // A token that contains var(--X) CONSUMES --X.
  // So the edge is: --X (provider) → thisToken (consumer).
  const edgeSet = new Set<string>()
  const edges: TokenEdge[] = []

  for (const node of nodes) {
    for (const varRef of extractVarRefs(node.value)) {
      const providerId = varToNodeId.get(varRef)
      if (providerId && providerId !== node.id) {
        const edgeId = `${providerId}→${node.id}`
        if (!edgeSet.has(edgeId)) {
          edgeSet.add(edgeId)
          edges.push({ id: edgeId, source: providerId, target: node.id, type: 'reference' })
        }
      }
    }
  }

  // ── Phase 3: override edges for theme nodes ──────────────────────────────
  // An override edge goes: base token (provider) → theme node (consumer/override).
  // Semantics: theme node "reads" the base token and replaces its value.
  const componentFileNames = new Set(
    nodes.filter(n => n.tier === 'component').map(n => n.fileName),
  )

  for (const node of nodes.filter(n => n.tier === 'theme')) {
    const filePath = path.join(cwd, 'tokens/themes', `${node.fileName}.json`)
    if (!existsSync(filePath)) continue

    try {
      const raw = JSON.parse(readFileSync(filePath, 'utf-8'))

      for (const [key, val] of Array.from(Object.entries(raw))) {
        if (typeof key !== 'string' || key.startsWith('$')) continue
        if (typeof val !== 'object' || val === null) continue

        // Resolve which base tokens this key overrides
        const baseVars: string[] = []

        if (SEMANTIC_COLOR_KEYS.has(key) || key === 'radius') {
          baseVars.push(`--${key}`)
        } else if (key.startsWith('component-')) {
          baseVars.push(`--${key}`)
        } else if (key.startsWith('font-')) {
          baseVars.push(`--${key}`)
        } else if (componentFileNames.has(key)) {
          // e.g. "badge": { "height": { "sm": ... } }
          // theme node id: `theme-orange--badge-height-sm`, base id: `--badge-height-sm`
          const subTokens = flatten(val as Record<string, unknown>, [key])
          for (const sub of subTokens) {
            baseVars.push(`--${sub.path}`)
          }
        }

        for (const baseVar of baseVars) {
          const baseId = varToNodeId.get(baseVar)
          if (!baseId) continue
          // edge: base token → theme override token
          const themeNodeId = `theme-${node.fileName}${baseVar}`
          const edgeId = `${baseId}→${themeNodeId}`
          if (!edgeSet.has(edgeId)) {
            edgeSet.add(edgeId)
            edges.push({ id: edgeId, source: baseId, target: themeNodeId, type: 'override' })
          }
        }
      }
    } catch {
      // skip
    }
  }

  // ── Collect unique token types ────────────────────────────────────────────
  const tokenTypes = Array.from(new Set(nodes.map(n => n.tokenType))).sort()

  return { nodes, edges, tokenTypes }
}
