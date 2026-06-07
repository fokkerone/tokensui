'use client'

import { useMemo, useState, useCallback } from 'react'
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  Handle,
  Position,
  type Node as FlowNode,
  type Edge as FlowEdge,
  type NodeTypes,
  type NodeProps,
} from '@xyflow/react'
import Dagre from '@dagrejs/dagre'
import '@xyflow/react/dist/style.css'
import { cn } from '@/lib/utils'
import type { TokenNode, TokenEdge, NodeTier } from '@/lib/token-graph'

// ── Tier colors ───────────────────────────────────────────────────────────────
const TIER_CONFIG: Record<NodeTier, {
  border: string
  dot: string
  minimap: string
  badge: string
}> = {
  base:      { border: 'border-violet-300 dark:border-violet-700', dot: 'bg-violet-400',  minimap: '#a78bfa', badge: 'text-violet-600 dark:text-violet-400' },
  semantic:  { border: 'border-blue-300 dark:border-blue-700',     dot: 'bg-blue-400',    minimap: '#60a5fa', badge: 'text-blue-600 dark:text-blue-400'   },
  component: { border: 'border-emerald-300 dark:border-emerald-700', dot: 'bg-emerald-400', minimap: '#34d399', badge: 'text-emerald-600 dark:text-emerald-400' },
  theme:     { border: 'border-amber-300 dark:border-amber-700',   dot: 'bg-amber-400',   minimap: '#fbbf24', badge: 'text-amber-600 dark:text-amber-400'  },
}

// ── Custom compact node ───────────────────────────────────────────────────────
type TokenFlowNode = FlowNode<TokenNode, 'token'>

function TokenNodeComponent({ data }: NodeProps<TokenFlowNode>) {
  const d = data as unknown as TokenNode
  const cfg = TIER_CONFIG[d.tier]

  return (
    <div className={cn(
      'w-52 rounded-md border bg-background px-2.5 py-2 text-[10px] shadow-sm',
      cfg.border,
    )}>
      {/* Input handle — always on the LEFT */}
      <Handle type="target" position={Position.Left}
        className="!w-1.5 !h-1.5 !border-0 !bg-muted-foreground/50" />

      <div className="flex items-center gap-1.5 mb-1">
        <span className={cn('inline-block size-1.5 rounded-full shrink-0', cfg.dot)} />
        <span className={cn('font-medium uppercase tracking-wide text-[8px]', cfg.badge)}>
          {d.tier} · {d.tokenType}
        </span>
      </div>

      <p className="font-mono font-semibold text-foreground leading-tight truncate" title={d.cssVar}>
        {d.cssVar}
      </p>

      <p className="font-mono text-muted-foreground/70 mt-0.5 leading-tight truncate" title={d.value}>
        {d.value}
      </p>

      {/* Output handle — always on the RIGHT */}
      <Handle type="source" position={Position.Right}
        className="!w-1.5 !h-1.5 !border-0 !bg-muted-foreground/50" />
    </div>
  )
}

const nodeTypes: NodeTypes = { token: TokenNodeComponent }

// ── Dagre layout ──────────────────────────────────────────────────────────────
const NODE_W = 208
const NODE_H = 72

function applyDagreLayout(
  flowNodes: FlowNode[],
  flowEdges: FlowEdge[],
): FlowNode[] {
  if (flowNodes.length === 0) return flowNodes

  const g = new Dagre.graphlib.Graph()
  g.setDefaultEdgeLabel(() => ({}))
  g.setGraph({ rankdir: 'LR', ranksep: 70, nodesep: 8, marginx: 32, marginy: 32 })

  for (const node of flowNodes) g.setNode(node.id, { width: NODE_W, height: NODE_H })
  for (const edge of flowEdges) {
    // Guard: both nodes must exist in the filtered set
    if (g.hasNode(edge.source) && g.hasNode(edge.target)) {
      g.setEdge(edge.source, edge.target)
    }
  }

  Dagre.layout(g)

  return flowNodes.map(node => ({
    ...node,
    position: {
      x: g.node(node.id).x - NODE_W / 2,
      y: g.node(node.id).y - NODE_H / 2,
    },
  }))
}

// ── Type filter toggle ────────────────────────────────────────────────────────
const TYPE_COLORS: Record<string, string> = {
  color:      'bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-300 ring-pink-300 dark:ring-pink-700',
  dimension:  'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 ring-blue-300 dark:ring-blue-700',
  fontFamily: 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300 ring-purple-300 dark:ring-purple-700',
  number:     'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300 ring-orange-300 dark:ring-orange-700',
  duration:   'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300 ring-teal-300 dark:ring-teal-700',
  unknown:    'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400 ring-zinc-300 dark:ring-zinc-600',
}

function typeColor(type: string) {
  return TYPE_COLORS[type] ?? TYPE_COLORS.unknown
}

// ── Legend ────────────────────────────────────────────────────────────────────
function Legend() {
  return (
    <div className="absolute bottom-12 left-3 z-10 rounded-lg border border-border bg-background/90 px-3 py-2 text-[10px] shadow-sm backdrop-blur space-y-1">
      {(Object.entries(TIER_CONFIG) as [NodeTier, (typeof TIER_CONFIG)[NodeTier]][]).map(([tier, cfg]) => (
        <div key={tier} className="flex items-center gap-1.5">
          <span className={cn('size-2 rounded-full', cfg.dot)} />
          <span className="text-muted-foreground capitalize">{tier}</span>
        </div>
      ))}
      <div className="border-t border-border pt-1 mt-1 space-y-1">
        <div className="flex items-center gap-1.5">
          <span className="w-4 border-t border-slate-400" />
          <span className="text-muted-foreground">var() Referenz</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-4 border-t border-dashed border-amber-400" />
          <span className="text-muted-foreground">Theme Override</span>
        </div>
      </div>
    </div>
  )
}

// ── Main diagram ──────────────────────────────────────────────────────────────
export function TokenDiagram({
  nodes: allNodes,
  edges: allEdges,
  tokenTypes: allTypes,
}: {
  nodes: TokenNode[]
  edges: TokenEdge[]
  tokenTypes: string[]
}) {
  // All types enabled by default — start with dimension only for performance
  const [activeTypes, setActiveTypes] = useState<Set<string>>(
    () => new Set(['dimension']),
  )

  const toggleType = useCallback((type: string) => {
    setActiveTypes(prev => {
      const next = new Set(prev)
      next.has(type) ? next.delete(type) : next.add(type)
      return next
    })
  }, [])

  const selectAll = useCallback(() => setActiveTypes(new Set(allTypes)), [allTypes])
  const selectNone = useCallback(() => setActiveTypes(new Set()), [])

  // ── Filter + layout ───────────────────────────────────────────────────────
  const { nodes: flowNodes, edges: flowEdges } = useMemo(() => {
    const visibleNodes = allNodes.filter(n => activeTypes.has(n.tokenType))
    const visibleIds   = new Set(visibleNodes.map(n => n.id))

    const visibleEdges = allEdges.filter(
      e => visibleIds.has(e.source) && visibleIds.has(e.target),
    )

    const rfNodes: FlowNode[] = visibleNodes.map(n => ({
      id:       n.id,
      type:     'token',
      position: { x: 0, y: 0 },
      data:     n,
      width:    NODE_W,
      height:   NODE_H,
    }))

    const rfEdges: FlowEdge[] = visibleEdges.map(e => ({
      id:       e.id,
      source:   e.source,
      target:   e.target,
      animated: e.type === 'reference',
      style:    e.type === 'override'
        ? { stroke: '#f59e0b', strokeDasharray: '5 3', opacity: 0.7 }
        : { stroke: '#94a3b8', opacity: 0.5 },
    }))

    const layouted = applyDagreLayout(rfNodes, rfEdges)
    return { nodes: layouted, edges: rfEdges }
  }, [allNodes, allEdges, activeTypes])

  const visibleCount = flowNodes.length
  const edgeCount    = flowEdges.length

  return (
    <div className="space-y-3">
      {/* Filter bar */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-xs text-muted-foreground shrink-0">Token-Typ:</span>
        {allTypes.map(type => {
          const active = activeTypes.has(type)
          return (
            <button
              key={type}
              onClick={() => toggleType(type)}
              className={cn(
                'inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium ring-1 transition-opacity',
                typeColor(type),
                !active && 'opacity-40',
              )}
            >
              {type}
            </button>
          )
        })}
        <div className="ml-auto flex gap-1.5 text-[11px] text-muted-foreground">
          <button onClick={selectAll}  className="hover:text-foreground transition-colors">Alle</button>
          <span>·</span>
          <button onClick={selectNone} className="hover:text-foreground transition-colors">Keine</button>
        </div>
        <span className="text-[11px] text-muted-foreground">
          {visibleCount} Nodes · {edgeCount} Kanten
        </span>
      </div>

      {/* Canvas */}
      <div
        style={{ height: 'calc(100vh - 310px)', minHeight: 560 }}
        className="relative rounded-xl border border-border overflow-hidden bg-background"
      >
        {visibleCount === 0 ? (
          <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
            No type selected
          </div>
        ) : (
          <ReactFlow
            key={activeTypes.size}      /* remount when filter changes so fitView fires */
            nodes={flowNodes}
            edges={flowEdges}
            nodeTypes={nodeTypes}
            fitView
            fitViewOptions={{ padding: 0.1 }}
            minZoom={0.04}
            maxZoom={2}
            nodesDraggable={false}
            nodesConnectable={false}
            elementsSelectable={false}
            proOptions={{ hideAttribution: true }}
          >
            <Background color="hsl(var(--border))" gap={24} size={1} />
            <Controls showInteractive={false} />
            <MiniMap
              nodeColor={node => {
                const tier = (node.data as unknown as TokenNode)?.tier
                return tier ? TIER_CONFIG[tier].minimap : '#94a3b8'
              }}
              maskColor="hsl(var(--background) / 0.7)"
              style={{ border: '1px solid hsl(var(--border))' }}
            />
          </ReactFlow>
        )}
        {visibleCount > 0 && <Legend />}
      </div>
    </div>
  )
}
