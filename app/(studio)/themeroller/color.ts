/** Resolves any CSS colour (oklch, var(), color-mix …) to #rrggbb via a probe + canvas. */
export function cssColorToHex(value: string, scope?: Element | null): string | null {
  if (typeof document === 'undefined') return null
  const probe = document.createElement('span')
  probe.style.color = value
  probe.style.display = 'none'
  ;(scope ?? document.body).appendChild(probe)
  const computed = getComputedStyle(probe).color
  probe.remove()
  if (!computed) return null
  const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
  if (!ctx) return null
  ctx.canvas.width = ctx.canvas.height = 1
  ctx.clearRect(0, 0, 1, 1)
  ctx.fillStyle = '#000'
  ctx.fillStyle = computed
  ctx.fillRect(0, 0, 1, 1)
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data
  return `#${[r, g, b].map((n) => n.toString(16).padStart(2, '0')).join('')}`
}

const UNIT = /^(-?\d*\.?\d+)(rem|px|em|%|ms|s)?$/

/** Nudges a numeric CSS value (rem/px/…); returns null when it is not a plain number+unit. */
export function stepValue(value: string, dir: 1 | -1, big: boolean): string | null {
  const m = value.trim().match(UNIT)
  if (!m) return null
  const unit = m[2] ?? ''
  const base = unit === 'rem' || unit === 'em' ? 0.125 : unit === 'px' ? 1 : unit === 's' ? 0.05 : unit === 'ms' ? 10 : unit === '%' ? 1 : 0.1
  const next = parseFloat(m[1]) + dir * base * (big ? 4 : 1)
  return `${Math.round(next * 1000) / 1000}${unit}`
}
