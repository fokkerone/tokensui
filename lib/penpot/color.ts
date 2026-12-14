/** CSS colour → a value Penpot accepts (hex or rgba). Penpot has no oklch, so everything is converted to sRGB. */

type Rgba = [number, number, number, number]
type Oklab = [number, number, number, number]

const clamp01 = (n: number) => Math.min(1, Math.max(0, n))
const toLinear = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
const toGamma = (c: number) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055)

function oklabToRgb([L, a, b, alpha]: Oklab): Rgba {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
  return [
    toGamma(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    toGamma(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    toGamma(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
    alpha,
  ].map((v, i) => (i < 3 ? clamp01(v) : v)) as Rgba
}

function rgbToOklab([r, g, b, alpha]: Rgba): Oklab {
  const [lr, lg, lb] = [r, g, b].map(toLinear)
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb)
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb)
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb)
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
    alpha,
  ]
}

const num = (s: string, percentScale = 1) => {
  const v = s.trim()
  if (v === 'none') return 0
  return v.endsWith('%') ? (parseFloat(v) / 100) * percentScale : parseFloat(v)
}

/** Splits on whitespace and the `/` alpha separator, keeping parenthesised groups whole */
function args(body: string): { parts: string[]; alpha: number } {
  const [main, alpha] = body.split('/')
  const parts = main.replace(/,/g, ' ').trim().split(/\s+/)
  if (parts.length === 4 && alpha === undefined) return { parts: parts.slice(0, 3), alpha: num(parts[3], 1) }
  return { parts, alpha: alpha === undefined ? 1 : num(alpha, 1) }
}

/** Splits `a, b, c` on top-level commas */
export function splitTop(value: string, sep = ','): string[] {
  const out: string[] = []
  let depth = 0
  let cur = ''
  for (const ch of value) {
    if (ch === '(') depth++
    if (ch === ')') depth--
    if (ch === sep && depth === 0) {
      out.push(cur.trim())
      cur = ''
    } else cur += ch
  }
  if (cur.trim()) out.push(cur.trim())
  return out
}

function parseOklab(input: string): Oklab | null {
  const v = input.trim().toLowerCase()
  if (v === 'transparent') return [0, 0, 0, 0]
  if (v === 'white') return rgbToOklab([1, 1, 1, 1])
  if (v === 'black') return rgbToOklab([0, 0, 0, 1])

  const hex = v.match(/^#([0-9a-f]{3,8})$/)
  if (hex) {
    let h = hex[1]
    if (h.length === 3 || h.length === 4) h = [...h].map((c) => c + c).join('')
    if (h.length !== 6 && h.length !== 8) return null
    const n = (i: number) => parseInt(h.slice(i, i + 2), 16) / 255
    return rgbToOklab([n(0), n(2), n(4), h.length === 8 ? n(6) : 1])
  }

  const fn = v.match(/^([a-z-]+)\(([\s\S]*)\)$/)
  if (!fn) return null
  const [, name, body] = fn

  if (name === 'oklch') {
    const { parts, alpha } = args(body)
    const L = num(parts[0], 1)
    const C = num(parts[1], 0.4)
    const h = (num(parts[2]) * Math.PI) / 180
    return [L, C * Math.cos(h), C * Math.sin(h), alpha]
  }
  if (name === 'oklab') {
    const { parts, alpha } = args(body)
    return [num(parts[0], 1), num(parts[1], 0.4), num(parts[2], 0.4), alpha]
  }
  if (name === 'rgb' || name === 'rgba') {
    const { parts, alpha } = args(body)
    const [r, g, b] = parts.map((p) => num(p, 255) / 255)
    return rgbToOklab([r, g, b, alpha])
  }
  if (name === 'hsl' || name === 'hsla') {
    const { parts, alpha } = args(body)
    const h = num(parts[0]) / 360
    const s = num(parts[1], 1) / (parts[1].endsWith('%') ? 1 : 100)
    const l = num(parts[2], 1) / (parts[2].endsWith('%') ? 1 : 100)
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s
    const p = 2 * l - q
    const hue = (t: number) => {
      t = (t + 1) % 1
      if (t < 1 / 6) return p + (q - p) * 6 * t
      if (t < 1 / 2) return q
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6
      return p
    }
    return rgbToOklab([hue(h + 1 / 3), hue(h), hue(h - 1 / 3), alpha])
  }
  if (name === 'color-mix') {
    // color-mix(in <space>, c1 [p1], c2 [p2]): mixed in oklab with premultiplied alpha
    const [space, a, b] = splitTop(body)
    if (!space?.startsWith('in ') || !a || !b) return null
    const stop = (s: string) => {
      const m = s.match(/^([\s\S]*?)\s+(-?[\d.]+)%$/)
      return m ? { color: parseOklab(m[1]), p: parseFloat(m[2]) / 100 } : { color: parseOklab(s), p: undefined }
    }
    const s1 = stop(a)
    const s2 = stop(b)
    if (!s1.color || !s2.color) return null
    let p1 = s1.p ?? (s2.p !== undefined ? 1 - s2.p : 0.5)
    let p2 = s2.p ?? 1 - p1
    const sum = p1 + p2
    if (sum <= 0) return null
    const scale = Math.min(1, sum)
    p1 /= sum
    p2 /= sum
    const [c1, c2] = [s1.color, s2.color]
    const alpha = c1[3] * p1 + c2[3] * p2
    if (alpha === 0) return [0, 0, 0, 0]
    const mix = (i: number) => (c1[i] * c1[3] * p1 + c2[i] * c2[3] * p2) / alpha
    return [mix(0), mix(1), mix(2), alpha * scale]
  }
  return null
}

const round = (n: number, d = 3) => Number(n.toFixed(d))

/** `#rrggbb`, or `rgba(r, g, b, a)` when translucent. null when the colour can't be read. */
export function toPenpotColor(css: string): string | null {
  const lab = parseOklab(css)
  if (!lab || lab.some((n) => Number.isNaN(n))) return null
  const [r, g, b, a] = oklabToRgb(lab).map((v, i) => (i < 3 ? Math.round(v * 255) : round(clamp01(v))))
  if (a >= 1) return `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`
  return `rgba(${r}, ${g}, ${b}, ${a})`
}
