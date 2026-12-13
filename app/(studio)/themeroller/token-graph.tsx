'use client'

import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  Background,
  Controls,
  Handle,
  Position,
  ReactFlow,
  applyNodeChanges,
  type Connection,
  type Edge,
  type Node,
  type NodeChange,
  type NodeProps,
  type ReactFlowInstance,
} from '@xyflow/react'
import Dagre from '@dagrejs/dagre'
import '@xyflow/react/dist/style.css'
import { Maximize2Icon, PlusIcon, XIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { overrideOf, setEffective, useRoller } from '@/lib/themeroller/store'
import type { CatalogIndex, CatalogToken, TokenScope } from './catalog'
import { family, scopeOf } from './catalog'
import { PICK, useUsage } from './select-tool'
import { EditorWindow, editorWindow, useIsEditorOpen } from './editor-window'
import { Picker } from './picker'

type Mode = 'light' | 'dark'

const NODE_W = 224
const NODE_H = 76
const MAX_NODES = 400
const VAR_REF = /var\(--([\w-]+)(?:\s*,[^)]*)?\)/g

const TIER: Record<string, { dot: string; border: string }> = {
  base: { dot: 'bg-violet-400', border: 'border-violet-400/50' },
  semantic: { dot: 'bg-blue-400', border: 'border-blue-400/50' },
  component: { dot: 'bg-emerald-400', border: 'border-emerald-400/50' },
  theme: { dot: 'bg-amber-400', border: 'border-amber-400/50' },
}

const refsOf = (value: string) => [...value.matchAll(VAR_REF)].map((m) => m[1])

// ─── Node ────────────────────────────────────────────────────────────────────

interface TokenNodeData extends Record<string, unknown> {
  token: CatalogToken
  override: string | undefined
  fallback: string
  own: boolean
  removable: boolean
  /** Whether the selected element (or the preview) consumes this token; undefined when not measured */
  usage?: 'used' | 'unused'
  scope: TokenScope
  onChange: (cssVar: string, value: string | undefined) => void
  onRemove: (cssVar: string) => void
}

const TokenNode = memo(function TokenNode({ data, selected }: NodeProps<Node<TokenNodeData>>) {
  const { token, override, fallback, own, removable, usage, scope, onChange, onRemove } = data
  const id = `graph-${token.cssVar}`
  const open = useIsEditorOpen(id)
  const isColor = token.type === 'color'
  const modified = override !== undefined
  const tier = TIER[token.set] ?? TIER.base

  return (
    <div
      className={cn(
        'rounded-md border bg-card px-2.5 py-2 text-[10px] text-card-foreground shadow-sm',
        tier.border,
        own ? 'ring-1 ring-emerald-400/30' : 'opacity-95',
        usage === 'unused' && 'opacity-40 transition-opacity hover:opacity-100 focus-within:opacity-100',
        selected && 'ring-2 ring-primary',
      )}
      style={{ width: NODE_W, ...(usage === 'used' && !selected ? { boxShadow: `0 0 0 2px ${PICK}` } : {}) }}
    >
      {token.set !== 'base' && (
        <Handle type="target" position={Position.Left} className="!size-2.5 !border-border !bg-muted-foreground" />
      )}
      <div className="mb-1 flex items-center gap-1.5">
        <span className={cn('size-1.5 shrink-0 rounded-full', tier.dot)} />
        <span className="truncate text-[8px] font-medium uppercase tracking-wide text-muted-foreground">
          {token.set} · {token.type}
        </span>
        {removable && (
          <button
            type="button"
            aria-label={`Remove ${token.cssVar} from graph`}
            onClick={() => onRemove(token.cssVar)}
            className="nodrag ml-auto cursor-pointer text-muted-foreground hover:text-destructive"
          >
            <XIcon className="size-3" />
          </button>
        )}
      </div>
      <p className="truncate font-mono text-[11px] font-semibold" title={`--${token.cssVar}`}>
        {token.cssVar}
      </p>
      <div className="nodrag nowheel mt-1 flex items-center gap-1">
        {isColor && (
          <button
            type="button"
            aria-label={`Edit colour ${token.cssVar}`}
            onClick={() => editorWindow.open(id)}
            className="relative size-5 shrink-0 cursor-pointer overflow-hidden rounded border border-border focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="absolute inset-0" style={{ background: override ?? fallback }} />
          </button>
        )}
        <input
          value={override ?? ''}
          placeholder={fallback}
          spellCheck={false}
          aria-label={`Value of ${token.cssVar}`}
          onChange={(e) => onChange(token.cssVar, e.target.value === '' ? undefined : e.target.value)}
          className={cn(
            'h-6 min-w-0 flex-1 rounded border bg-background px-1.5 font-mono text-[10px] outline-none placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-ring',
            modified ? 'border-primary/50' : 'border-border',
          )}
        />
        <button
          type="button"
          aria-label={`Open editor for ${token.cssVar}`}
          title="Open editor"
          onClick={() => editorWindow.open(id)}
          className="flex size-5 shrink-0 cursor-pointer items-center justify-center rounded text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Maximize2Icon className="size-3" />
        </button>
      </div>
      <Handle type="source" position={Position.Right} className="!size-2.5 !border-border !bg-muted-foreground" />
      {open && (
        <EditorWindow
          title={token.cssVar}
          cssVar={token.cssVar}
          isColor={isColor}
          override={override}
          fallback={fallback}
          scope={scope}
          onChange={(v) => onChange(token.cssVar, v)}
        />
      )}
    </div>
  )
})

const nodeTypes = { token: TokenNode }

// ─── Graph ───────────────────────────────────────────────────────────────────

function layout(ids: string[], edges: Edge[]) {
  const linked = new Set(edges.flatMap((e) => [e.source, e.target]))
  const connected = ids.filter((id) => linked.has(id))
  const loose = ids.filter((id) => !linked.has(id))

  const g = new Dagre.graphlib.Graph()
  g.setDefaultEdgeLabel(() => ({}))
  g.setGraph({ rankdir: 'LR', ranksep: 80, nodesep: 12, marginx: 24, marginy: 24 })
  connected.forEach((id) => g.setNode(id, { width: NODE_W, height: NODE_H }))
  edges.forEach((e) => g.hasNode(e.source) && g.hasNode(e.target) && g.setEdge(e.source, e.target))
  Dagre.layout(g)

  const out = new Map<string, { x: number; y: number }>()
  let right = 0
  for (const id of connected) {
    const p = g.node(id)
    out.set(id, { x: p.x - NODE_W / 2, y: p.y - NODE_H / 2 })
    right = Math.max(right, p.x + NODE_W / 2)
  }
  // unlinked tokens: compact grid next to the linked graph instead of one tall column
  const cols = Math.max(2, Math.ceil(Math.sqrt(loose.length / 2)))
  const x0 = connected.length ? right + 80 : 24
  loose.forEach((id, i) =>
    out.set(id, { x: x0 + (i % cols) * (NODE_W + 16), y: 24 + Math.floor(i / cols) * (NODE_H + 12) }),
  )
  return out
}

export function TokenGraph({ index, name, mode }: { index: CatalogIndex; name: string; mode: Mode }) {
  const roller = useRoller()
  const { standard } = roller
  const own = useMemo(() => index.components.get(name) ?? [], [index, name])
  const types = useMemo(() => [...new Set(own.map((t) => t.type))].sort(), [own])
  const families = useMemo(() => [...new Set(own.map(family))], [own])

  const [activeTypes, setActiveTypes] = useState<Set<string>>(() => new Set(['color']))
  const [fam, setFam] = useState('')
  const usage = useUsage(name)
  const [extra, setExtra] = useState<string[]>([])

  useEffect(() => {
    setActiveTypes(new Set(types.includes('color') ? ['color'] : types.slice(0, 1)))
    setFam('')
    setExtra([])
  }, [name, types])

  // A canvas selection shows the token types it uses, across all families
  const scope = usage?.scope
  useEffect(() => {
    if (!scope || scope === 'preview' || !usage) return
    const used = new Set(own.filter((t) => usage.used.has(t.cssVar)).map((t) => t.type))
    if (used.size) setActiveTypes(used)
    setFam('')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scope, own])

  const valueOf = useCallback(
    (t: CatalogToken) => {
      return overrideOf(roller, t.cssVar, mode) ?? (mode === 'dark' ? (t.darkValue ?? t.value) : t.value)
    },
    [roller, mode],
  )

  const { tokenSet, edges, ownIds, lit } = useMemo(() => {
    const set = new Map<string, CatalogToken>()
    const ownIds = new Set<string>()
    for (const t of own) {
      if (!activeTypes.has(t.type) || (fam && family(t) !== fam)) continue
      set.set(t.cssVar, t)
      ownIds.add(t.cssVar)
    }
    for (const id of extra) {
      const t = index.byVar.get(id)
      if (t) set.set(id, t)
    }
    // pull in everything the visible tokens reference, transitively
    const queue = [...set.values()]
    while (queue.length && set.size < MAX_NODES) {
      const t = queue.pop()!
      for (const r of refsOf(valueOf(t))) {
        const ref = index.byVar.get(r)
        if (ref && !set.has(ref.cssVar)) {
          set.set(ref.cssVar, ref)
          queue.push(ref)
        }
      }
    }
    const edges: Edge[] = []
    for (const t of set.values()) {
      for (const r of new Set(refsOf(valueOf(t)))) {
        if (set.has(r) && r !== t.cssVar) {
          edges.push({
            id: `${r}->${t.cssVar}`,
            source: r,
            target: t.cssVar,
            style: { stroke: overrideOf(roller, t.cssVar, mode) !== undefined ? 'var(--primary)' : '#94a3b8', strokeWidth: 1.5 },
          })
        }
      }
    }
    // Used tokens plus everything they reference
    let lit: Set<string> | null = null
    if (usage) {
      const hit = new Set<string>()
      const queue = [...usage.used].filter((id) => set.has(id))
      while (queue.length) {
        const id = queue.pop()!
        if (hit.has(id)) continue
        hit.add(id)
        const t = set.get(id)
        if (t) queue.push(...refsOf(valueOf(t)).filter((r) => set.has(r)))
      }
      lit = hit
      for (const e of edges) {
        if (!hit.has(e.source) || !hit.has(e.target)) e.style = { ...e.style, opacity: 0.25 }
        else e.style = { ...e.style, stroke: PICK }
      }
    }
    return { tokenSet: set, edges, ownIds, lit }
  }, [own, activeTypes, fam, extra, index, valueOf, roller, mode, usage])

  const onChange = useCallback(
    (cssVar: string, v: string | undefined) => setEffective(cssVar, mode, v),
    [mode],
  )
  const onRemove = useCallback((cssVar: string) => setExtra((x) => x.filter((i) => i !== cssVar)), [])

  const structure = useMemo(
    () => `${[...tokenSet.keys()].sort().join('|')}#${edges.map((e) => e.id).sort().join('|')}`,
    [tokenSet, edges],
  )
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const positions = useMemo(() => layout([...tokenSet.keys()], edges), [structure])

  const base: Node<TokenNodeData>[] = useMemo(
    () =>
      [...tokenSet.values()].map((t) => {
        return {
          id: t.cssVar,
          type: 'token',
          position: positions.get(t.cssVar) ?? { x: 0, y: 0 },
          data: {
            token: t,
            override: overrideOf(roller, t.cssVar, mode),
            fallback: mode === 'dark' ? (t.darkValue ?? t.value) : t.value,
            own: ownIds.has(t.cssVar),
            removable: extra.includes(t.cssVar),
            usage: lit ? (lit.has(t.cssVar) ? 'used' : 'unused') : undefined,
            scope: scopeOf(index, t.cssVar),
            onChange,
            onRemove,
          },
        }
      }),
    [tokenSet, roller, mode, positions, ownIds, extra, lit, onChange, onRemove],
  )

  const lastLayout = useRef<Map<string, { x: number; y: number }>>(new Map())
  const [nodes, setNodes] = useState<Node<TokenNodeData>[]>([])
  useEffect(() => {
    setNodes((prev) => {
      const old = new Map(prev.map((n) => [n.id, n]))
      return base.map((n) => {
        const p = old.get(n.id)
        // keep measured size and user-dragged position, refresh data only
        return p && positions.get(n.id) === lastLayout.current.get(n.id) ? { ...p, data: n.data } : { ...n, measured: p?.measured }
      })
    })
    lastLayout.current = positions
  }, [base, positions])


  const onNodesChange = useCallback(
    (changes: NodeChange<Node<TokenNodeData>>[]) => setNodes((ns) => applyNodeChanges(changes, ns)),
    [],
  )

  const flow = useRef<ReactFlowInstance<Node<TokenNodeData>> | null>(null)
  useEffect(() => {
    const t = setTimeout(() => flow.current?.fitView({ padding: 0.15, maxZoom: 1 }), 150)
    return () => clearTimeout(t)
  }, [structure])

  // a → b is invalid when b already (transitively) feeds a: it would create a cycle
  const feeds = useCallback(
    (from: string, to: string, seen = new Set<string>()): boolean => {
      if (from === to) return true
      if (seen.has(from)) return false
      seen.add(from)
      const t = index.byVar.get(from)
      return !!t && refsOf(valueOf(t)).some((r) => feeds(r, to, seen))
    },
    [index, valueOf],
  )

  const isValidConnection = useCallback(
    (c: Connection | Edge) => {
      const s = index.byVar.get(c.source)
      const t = index.byVar.get(c.target)
      return !!s && !!t && t.set !== 'base' && s.cssVar !== t.cssVar && s.type === t.type && !feeds(s.cssVar, t.cssVar)
    },
    [index, feeds],
  )

  const onConnect = useCallback(
    (c: Connection) => c.source && c.target && onChange(c.target, `var(--${c.source})`),
    [onChange],
  )

  // deleting a link bakes the source's current value into the target, so it becomes a direct value
  const onEdgesDelete = useCallback(
    (deleted: Edge[]) => {
      for (const e of deleted) {
        const target = index.byVar.get(e.target)
        const source = index.byVar.get(e.source)
        if (!target || !source) continue
        const re = new RegExp(`var\\(--${e.source}(?:\\s*,[^)]*)?\\)`, 'g')
        onChange(e.target, valueOf(target).replace(re, valueOf(source)))
      }
    },
    [index, valueOf, onChange],
  )

  const addable = useMemo(
    () =>
      index.all
        .filter((t) => !tokenSet.has(t.cssVar) && t.set !== 'theme')
        .map((t) => ({ id: t.cssVar, label: t.cssVar, hint: `${t.set} · ${t.type}` })),
    [index, tokenSet],
  )

  const toggleType = (t: string) =>
    setActiveTypes((prev) => {
      const next = new Set(prev)
      if (next.has(t)) next.delete(t)
      else next.add(t)
      return next
    })

  return (
    <div className="flex h-full min-h-0 flex-col bg-card">
      <div className="flex shrink-0 flex-wrap items-center gap-2 border-b border-border px-3 py-1.5 text-[11px]">
        <span className="font-semibold uppercase tracking-wide text-muted-foreground">Token graph</span>
        <span className="text-muted-foreground">{name}</span>
        <div className="ml-2 flex items-center gap-1">
          {types.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={activeTypes.has(t)}
              onClick={() => toggleType(t)}
              className={cn(
                'cursor-pointer rounded-full px-2 py-0.5 ring-1 ring-border focus-visible:ring-2 focus-visible:ring-ring',
                activeTypes.has(t) ? 'bg-primary/15 text-foreground' : 'text-muted-foreground opacity-60',
              )}
            >
              {t}
            </button>
          ))}
        </div>
        <select
          aria-label="Token family"
          value={fam}
          onChange={(e) => setFam(e.target.value)}
          className="h-6 cursor-pointer rounded border border-border bg-background px-1 text-[11px] focus-visible:ring-2 focus-visible:ring-ring"
        >
          <option value="">All families</option>
          {families.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>
        <Picker
          triggerLabel="Add token to graph"
          trigger={
            <>
              <PlusIcon className="size-3" /> Add token
            </>
          }
          triggerClassName="h-6 gap-1 rounded border border-border bg-background px-2 text-[11px]"
          items={addable}
          placeholder="Search tokens…"
          onPick={(id) => setExtra((x) => [...x, id])}
        />
        {usage && (
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <span className="size-2 rounded-full" style={{ background: PICK }} aria-hidden />
            {own.filter((t) => usage.used.has(t.cssVar)).length} of {own.length} used by{' '}
            <code className="font-mono text-foreground">{usage.scope === 'preview' ? `${name} preview` : usage.scope}</code>
          </span>
        )}
        <span className="ml-auto text-muted-foreground">
          {nodes.length} nodes · {edges.length} links · drag a handle to link, select a link + ⌫ to detach
        </span>
      </div>
      <div className="min-h-0 flex-1">
        <ReactFlow
          onInit={(i) => (flow.current = i)}
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          onConnect={onConnect}
          onEdgesDelete={onEdgesDelete}
          isValidConnection={isValidConnection}
          fitView
          fitViewOptions={{ padding: 0.15, maxZoom: 1 }}
          minZoom={0.1}
          maxZoom={1.5}
          deleteKeyCode={['Backspace', 'Delete']}
          proOptions={{ hideAttribution: true }}
          colorMode={mode}
        >
          <Background gap={20} size={1} />
          <Controls showInteractive={false} />
        </ReactFlow>
      </div>
    </div>
  )
}
