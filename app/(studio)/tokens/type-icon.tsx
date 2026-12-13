import {
  ArrowRightLeftIcon,
  BlendIcon,
  BoldIcon,
  BracesIcon,
  CaseSensitiveIcon,
  FolderIcon,
  FolderTreeIcon,
  HashIcon,
  LayersIcon,
  PaletteIcon,
  QuoteIcon,
  RulerIcon,
  SplineIcon,
  SquareDashedIcon,
  SquareIcon,
  TimerIcon,
  TypeIcon,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * Token types of the Design Tokens Format Module 2025.10
 * (https://www.designtokens.org/TR/2025.10/format/), §8 primitive and §9 composite.
 */
export type TypeKind = 'primitive' | 'composite' | 'custom'

export interface TypeMeta {
  label: string
  kind: TypeKind
  icon: LucideIcon
}

const META: Record<string, TypeMeta> = {
  // §8 primitive
  color: { label: 'Color', kind: 'primitive', icon: PaletteIcon },
  dimension: { label: 'Dimension', kind: 'primitive', icon: RulerIcon },
  fontFamily: { label: 'Font family', kind: 'primitive', icon: TypeIcon },
  fontWeight: { label: 'Font weight', kind: 'primitive', icon: BoldIcon },
  duration: { label: 'Duration', kind: 'primitive', icon: TimerIcon },
  cubicBezier: { label: 'Cubic Bézier', kind: 'primitive', icon: SplineIcon },
  number: { label: 'Number', kind: 'primitive', icon: HashIcon },
  // §9 composite
  strokeStyle: { label: 'Stroke style', kind: 'composite', icon: SquareDashedIcon },
  border: { label: 'Border', kind: 'composite', icon: SquareIcon },
  transition: { label: 'Transition', kind: 'composite', icon: ArrowRightLeftIcon },
  shadow: { label: 'Shadow', kind: 'composite', icon: LayersIcon },
  gradient: { label: 'Gradient', kind: 'composite', icon: BlendIcon },
  typography: { label: 'Typography', kind: 'composite', icon: CaseSensitiveIcon },
  // not in the spec, used by this repo's token files
  string: { label: 'String', kind: 'custom', icon: QuoteIcon },
  other: { label: 'Other', kind: 'custom', icon: BracesIcon },
}

export const DTCG_TYPES = Object.keys(META).filter((t) => META[t].kind !== 'custom')

export const typeMeta = (type: string): TypeMeta =>
  META[type] ?? { label: type, kind: 'custom', icon: BracesIcon }

const KIND_TONE: Record<TypeKind, string> = {
  primitive: 'text-sky-600 dark:text-sky-400',
  composite: 'text-violet-600 dark:text-violet-400',
  custom: 'text-(--studio-muted-fg)',
}

export function TokenTypeIcon({ type, className }: { type: string; className?: string }) {
  const { label, kind, icon: Icon } = typeMeta(type)
  const name = `${label} (${kind})`
  return (
    <span role="img" aria-label={name} title={name} className={cn('inline-flex shrink-0', KIND_TONE[kind], className)}>
      <Icon aria-hidden className="size-3.5" />
    </span>
  )
}

/** A DTCG group is any object without `$value`; nested groups are subgroups (§6). */
export function GroupIcon({ nested, className }: { nested?: boolean; className?: string }) {
  const Icon = nested ? FolderTreeIcon : FolderIcon
  const name = nested ? 'Subgroup' : 'Group'
  return (
    <span role="img" aria-label={name} title={name} className={cn('inline-flex shrink-0 text-(--studio-muted-fg)', className)}>
      <Icon aria-hidden className="size-3.5" />
    </span>
  )
}
