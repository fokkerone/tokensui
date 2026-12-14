import { Badge } from '@/registry/default/ui/badge/base'
import { Float, type FloatPlacement } from '@/registry/default/ui/float/base'

const PLACEMENTS: FloatPlacement[] = [
  'top-start',
  'top-center',
  'top-end',
  'middle-start',
  'middle-center',
  'middle-end',
  'bottom-start',
  'bottom-center',
  'bottom-end',
]

export default function Component() {
  return (
    <div className="grid grid-cols-3 gap-10">
      {PLACEMENTS.map((placement) => (
        <div
          key={placement}
          className="relative flex h-16 w-28 items-center justify-center rounded-lg border border-dashed text-xs text-muted-foreground"
        >
          {placement}
          <Float placement={placement} aria-hidden="true">
            <Badge shape="circle" size="sm" variant="primary">
              3
            </Badge>
          </Float>
        </div>
      ))}
    </div>
  )
}
