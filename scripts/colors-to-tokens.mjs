#!/usr/bin/env node
/**
 * colors-to-tokens.mjs — turn fixed colour classes of a component into component tokens.
 *
 *   node scripts/colors-to-tokens.mjs <component> [--dry]
 *
 * `data-checked:bg-primary` in the switch root becomes the token `switch-bg-checked`
 * (value `var(--primary)`) in tokens/components/switch.json and the class
 * `data-checked:bg-(--c-switch-bg-checked)`. A matching `dark:` class becomes the token's
 * dark value (`$extensions.mode.dark`) and is removed. Values come from Tailwind's own
 * output, so `bg-primary/90` keeps its exact colour-mix.
 *
 * Names follow the grammar --{comp}[-{part}][-{variant}]-{property}[-{state}].
 * Anything it can't name (unknown state variants, colour props without a grammar slot)
 * is listed with `?` and left as is, for a hand edit. Run tokens-to-module.mjs afterwards.
 */
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'fs'
import path from 'path'

const ROOT = process.cwd()
const [name, ...flags] = process.argv.slice(2)
const dry = flags.includes('--dry')
const twn = await import(path.join(ROOT, 'node_modules/.pnpm/@tailwindcss+node@4.3.0/node_modules/@tailwindcss/node/dist/index.mjs'))

const dir = path.join(ROOT, 'registry/default/ui', name)
const jsonPath = path.join(ROOT, 'tokens/components', `${name}.json`)
const files = readdirSync(dir, { recursive: true })
  .map(String)
  .filter((f) => /\.tsx?$/.test(f) && !/\.(stories|test)\.tsx?$/.test(f))

const SEMANTIC = 'primary|secondary|muted|accent|destructive|foreground|background|card|popover|input|border|ring|sidebar|chart|success|warning|info|white|black'
const COLOR = /^()(bg|text|border-[trblxyse]|border|ring-offset|ring|outline|fill|stroke|divide|caret|decoration|accent|from|via|to|shadow)-(.+)$/
/** CSS properties that carry the colour of a utility */
const COLOR_PROP = /^(color|background-color|border(-(top|right|bottom|left|inline|block|inline-start|inline-end))?-color|outline-color|fill|stroke|caret-color|accent-color|text-decoration-color|--tw-(ring|ring-offset|shadow)-color)$/
const PROP = {
  bg: 'bg', text: 'fg', border: 'border', 'border-t': 'border', 'border-b': 'border', 'border-l': 'border', 'border-r': 'border',
  'border-x': 'border', 'border-y': 'border', 'border-s': 'border', 'border-e': 'border', divide: 'border',
  ring: 'ring', 'ring-offset': 'ring-offset', outline: 'ring', fill: 'fg', stroke: 'fg', shadow: 'shadow-color',
}
const TYPED = { bg: '', fill: '', stroke: '', ring: '' } // everything else gets the explicit color: hint (text, border-*, outline, ring-offset, shadow …)

const STATE_RULES = [
  [/^(group-|peer-)?hover$/, 'hover'],
  [/^(group-|peer-)?(focus|focus-visible|focus-within)$/, 'focus'],
  [/^active$/, 'active'],
  [/^(data-disabled|data-\[disabled(=true)?\]|disabled|aria-disabled|has-disabled|group-data-\[disabled(=true)?\])$/, 'disabled'],
  [/^(data-indeterminate|data-\[indeterminate\]|data-checked|data-\[checked\]|data-\[state=checked\]|aria-checked|has-checked|has-data-checked|has-data-\[checked\]|data-\[checked=true\]|peer-data-checked|group-data-checked)$/, 'checked'],
  [/^(data-highlighted|data-\[highlighted\])$/, 'hover'],
  [/^(data-\[state=on\]|data-pressed|data-\[pressed\]|aria-pressed|aria-selected|data-selected|data-\[selected(=true|='true')?\]|data-\[state=active\]|data-active|data-\[active(=true)?\]|aria-current|aria-\[current=page\]|data-\[active=true\])$/, 'selected'],
  [/^(data-\[state=open\]|data-open|aria-expanded|data-popup-open|data-\[popup-open\]|data-\[open\]|group-data-\[state=open\])$/, 'open'],
  [/^(data-\[error=true\]|has-aria-invalid|aria-invalid|data-invalid|data-\[invalid(=true)?\]|in-data-\[invalid=true\]|aria-\[invalid=true\]|group-data-\[invalid=true\])$/, 'invalid'],
  [/^(data-unchecked|data-\[unchecked\]|data-\[state=unchecked\])$/, ''],
]
const NEUTRAL = /^(not-[\w-]+|not-data-\[[^\]]*\]|rtl|ltr|not-disabled|not-data-disabled|not-\[[^\]]*\]|\*|\[&[^\]]*\]|sm|md|lg|xl|motion-safe|print)$/

const camelSplit = (s) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()

// ── literals (same scanner as tokens-to-module) ──────────────────────────────
function literals(src) {
  const out = []
  for (let i = 0; i < src.length; i++) {
    const ch = src[i]
    if (ch === '/' && src[i + 1] === '/') {
      i = src.indexOf('\n', i)
      if (i < 0) break
      continue
    }
    if (ch === '/' && src[i + 1] === '*') {
      i = src.indexOf('*/', i) + 1
      continue
    }
    if (ch !== '"' && ch !== "'" && ch !== '`') continue
    let j = i + 1
    let depth = 0
    for (; j < src.length; j++) {
      if (src[j] === '\\') {
        j++
        continue
      }
      if (ch === '`' && src[j] === '$' && src[j + 1] === '{') {
        depth++
        j++
        continue
      }
      if (ch === '`' && depth && src[j] === '}') {
        depth--
        continue
      }
      if (!depth && src[j] === ch) break
      if (ch !== '`' && src[j] === '\n') break
    }
    out.push({ start: i, end: j + 1, quote: ch, body: src.slice(i + 1, j) })
    i = j
  }
  return out
}

/** part/variant of the literal: cva name and variant key, or the JSX element's data-slot */
function where(src, lit) {
  const before = src.slice(0, lit.start)
  let cva = null
  for (const m of before.matchAll(/(?:const|let)\s+(\w+)\s*=\s*cva\(/g)) cva = m
  if (cva) {
    let depth = 0
    let inside = true
    const from = cva.index + cva[0].length - 1
    for (let i = from; i < lit.start; i++) {
      if (src[i] === '(') depth++
      else if (src[i] === ')' && --depth === 0) {
        inside = false
        break
      }
    }
    if (inside) {
      const raw = camelSplit(cva[1].replace(/Variants$/, ''))
      const part = raw === name || raw.replace(/-/g, '') === name.replace(/-/g, '') ? '' : raw.startsWith(`${name}-`) ? raw.slice(name.length + 1) : raw
      const seg = src.slice(from, lit.start)
      const key = seg.match(/["']?([\w-]+)["']?\s*:\s*$/)?.[1]
      let group = null
      if (key) {
        let d = 0
        for (let i = seg.length - 1; i >= 0; i--) {
          if (seg[i] === '}') d++
          else if (seg[i] === '{') {
            if (d === 0) {
              group = seg.slice(0, i).match(/["']?([\w-]+)["']?\s*:\s*$/)?.[1]
              break
            }
            d--
          }
        }
      }
      const variant = group === 'variant' ? key : null
      let other = key && group && group !== 'variant' && group !== 'variants' ? (key === 'true' ? camelSplit(group) : `${camelSplit(group)}-${camelSplit(key)}`) : null
      if (key === 'className' || key === 'class') {
        // compoundVariants entry: { variant: "primary", appearance: "solid", className: "…" }
        const obj = seg.slice(seg.lastIndexOf('{'))
        const pairs = [...obj.matchAll(/(\w+)\s*:\s*(?:["']([\w-]+)["']|(true|false))/g)].filter(([, k]) => k !== 'className' && k !== 'class')
        other = pairs.map(([, k, v, b]) => (b === 'true' ? k : b === 'false' ? `not-${k}` : v)).join('-') || 'compound'
      }
      return { part, variant, other }
    }
  }
  const tagStart = before.lastIndexOf('<')
  const tagText = src.slice(tagStart, src.indexOf('>', lit.end) + 1)
  const slot = tagText.match(/data-slot=["']([\w-]+)["']/)?.[1]
  if (slot) return { part: slot === name ? '' : slot.startsWith(`${name}-`) ? slot.slice(name.length + 1) : slot, variant: null, other: null }
  // `const sliderTrackClasses = "…"` → track
  const constName = before.match(/(?:const|let)\s+(\w+)\s*=\s*$/)?.[1]
  if (constName) {
    const part = camelSplit(constName).replace(/-(classes|class|styles|variants)$/, '').replace(new RegExp(`^${name}(-|$)`), '')
    return { part, variant: null, other: null }
  }
  // no data-slot: an icon component → its name, otherwise the object key or the function
  const tag = tagStart >= 0 && /^<[\w.]+/.test(tagText) ? tagText.match(/^<([\w.]+)/)[1].split('.').pop() : null
  if (tag && /^[A-Z]/.test(tag)) return { part: camelSplit(tag[0].toLowerCase() + tag.slice(1)), variant: null, other: null }
  const key = before.match(/["']?([\w-]+)["']?\s*:\s*$/)?.[1]
  const fn = [...before.matchAll(/function\s+(\w+)/g)].pop()?.[1]
  const fromFn = fn ? camelSplit(fn).replace(new RegExp(`^${name}-?`), '') : ''
  const htmlTag = tag && /^[a-z]/.test(tag) ? tag : ''
  return { part: [fromFn, key && key !== 'className' ? key : '', htmlTag].filter(Boolean).join('-'), variant: null, other: null }
}

/** `hover:[&_svg]:bg-x` → ['hover', '[&_svg]', 'bg-x'], colons inside [] and () kept */
function splitVariants(cls) {
  const out = []
  let cur = ''
  let depth = 0
  for (const c of cls) {
    if (c === '[' || c === '(') depth++
    if (c === ']' || c === ')') depth--
    if (c === ':' && !depth) {
      out.push(cur)
      cur = ''
    } else cur += c
  }
  out.push(cur)
  return out
}

/** a variant that targets a child: `[&_[data-slot=alert-icon]]` → icon, `[&_svg]` → icon */
function childPart(v) {
  const slot = v.match(/^(?:\[&(?:_|>)\*?\[data-slot=['"]?([\w-]+)['"]?\]\]|\*{1,2}:?data-\[slot=([\w-]+)\])$/)
  if (slot) {
    const s = slot[1] ?? slot[2]
    return s.startsWith(`${name}-`) ? s.slice(name.length + 1) : s
  }
  if (/^\[&(?:_|>)svg(?::not\([^)]*\))*\]$/.test(v)) return 'icon'
  if (/^\[&(?:_|>)a(?::hover)?\]$/.test(v)) return 'link'
  if (v === 'placeholder' || v === 'data-[placeholder]') return 'placeholder'
  const attr = v.match(/^\[&(?:_|>)\[([\w-]+)\]\]$/)?.[1]
  if (attr) return attr.replace(/^(cmdk|data|aria)-/, '')
  return null
}

// ── collect colour classes ───────────────────────────────────────────────────
const found = []
for (const f of files) {
  const src = readFileSync(path.join(dir, f), 'utf8')
  for (const lit of literals(src)) {
    const toks = lit.body.split(/\s+/).filter(Boolean)
    const hits = []
    for (const t of toks) {
      if (t.includes('${')) continue
      const chain = splitVariants(t)
      const util = chain.pop()
      if (util.includes('--c-')) continue
      const m = util.replace(/^!/, '').match(COLOR)
      if (!m) continue
      hits.push({ cls: t, chain, util, utilName: m[2], color: m[3] })
    }
    if (hits.length) found.push({ file: f, src, lit, toks, hits, at: where(src, lit) })
  }
}

// exact values from Tailwind
const globals = readFileSync(path.join(ROOT, 'styles/globals.css'), 'utf8')
const compiler = await twn.compile(globals, { base: path.join(ROOT, 'styles'), onDependency() {} })
const utils = [...new Set(found.flatMap((x) => x.hits.map((h) => h.util.replace(/^!/, ''))))]
const out = compiler.build(utils)
const esc = (c) => '.' + c.replace(/[^\w-]/g, (m) => '\\' + m)
function valueOf(util) {
  const i = out.indexOf(esc(util) + ' {')
  if (i < 0) return null
  const body = out.slice(i, out.indexOf('\n  }\n', i))
  // only utilities that set nothing but a colour; the colour-mix (@supports) version is the one browsers use
  const decls = [...body.matchAll(/(?:^|\n)\s*([\w-]+):\s*([^;]+);/g)]
  if (!decls.length || decls.some(([, p]) => !COLOR_PROP.test(p))) return null
  const [, prop, v] = decls.at(-1)
  // shadow colours: the utility wraps the token in color-mix(… var(--tw-shadow-alpha) …) itself
  const bare = prop === '--tw-shadow-color' && v.trim().match(/^color-mix\(in oklab, (.*) var\(--tw-shadow-alpha\), transparent\)$/)
  return bare ? bare[1] : v.trim()
}

// token prefix: the JSON's own top-level key (radio-group.json uses `radio`)
const prefix = existsSync(jsonPath) ? Object.keys(JSON.parse(readFileSync(jsonPath, 'utf8')))[0] ?? name : name

// ── types of the tokens already in the JSON ──────────────────────────────────
const existingTypes = new Map()
if (existsSync(jsonPath)) {
  const walk = (o, p) => {
    if (o && typeof o === 'object' && '$value' in o) return existingTypes.set(p.join('-'), o.$type)
    if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) if (!k.startsWith('$')) walk(v, [...p, k])
  }
  walk(JSON.parse(readFileSync(jsonPath, 'utf8')), [])
}

// ── name every hit ───────────────────────────────────────────────────────────
const tokens = new Map() // token → { light, dark, $type }
const plan = [] // { found, hit, token, newCls, drop }
const problems = []
for (const x of found) {
  for (const h of x.hits) {
    const value = valueOf(h.util.replace(/^!/, ''))
    if (!value) continue // not a colour (text-sm, ring-2, border-0 …)
    // svg shapes (arrows): fill is the surface, stroke the outline
    const svgShape = /arrow/.test(x.at.part ?? '')
    const prop = svgShape && h.utilName === 'fill' ? 'bg' : svgShape && h.utilName === 'stroke' ? 'border' : PROP[h.utilName]
    const dark = h.chain.includes('dark')
    const chain = h.chain.filter((c) => c !== 'dark')
    let state = null
    let unknown = null
    const sub = []
    let star = false
    let variantFromData = null
    for (const c of chain) {
      // group-/peer-/has- forms: name the state, variant or context they react to
      const gp = c.match(/^(?:group|peer)-(hover|focus|focus-visible|active|disabled|data-active|data-disabled)(?:\/[\w-]+)?$/)
      if (gp) {
        const st = { hover: 'hover', focus: 'focus', 'focus-visible': 'focus', active: 'active', disabled: 'disabled', 'data-active': 'selected', 'data-disabled': 'disabled' }[gp[1]]
        if (state === null || state === '') state = st
        continue
      }
      if (c === 'before' || c === 'after') {
        sub.push(c)
        continue
      }
      const inState = c.match(/^in-(focus-visible|focus|hover)$/)?.[1] ?? (/^(in|group|peer)-data-\[(selected|active)(=true)?\]/.test(c) ? 'selected' : null)
      if (inState) {
        if (state === null || state === '') state = { 'focus-visible': 'focus', focus: 'focus', hover: 'hover', selected: 'selected' }[inState] ?? inState
        continue
      }
      const gd = c.match(/^(?:group|peer|has|in)-data-\[([\w-]+)=([\w-]+)\](?:\/[\w-]+)?$/)
      if (gd) {
        if (gd[1] === 'variant') variantFromData = gd[2]
        else sub.push(`${gd[1]}-${gd[2]}`)
        continue
      }
      if (star && c === '[svg]') {
        sub.push('icon')
        star = false
        continue
      }
      const dv = c.match(/^data-\[variant=([\w-]+)\]$/)?.[1]
      if (dv) {
        variantFromData = dv
        continue
      }
      if (c === '*' || c === '**') {
        star = true
        continue
      }
      if (star) {
        // `*:data-[slot=avatar]:…`, `*:[a]:…` — the children
        const s = c.match(/^data-\[slot=([\w-]+)\]$/)?.[1]
        sub.push(s ? (s.startsWith(`${name}-`) ? s.slice(name.length + 1) : s) : c === '[a]' ? 'link' : 'children')
        star = false
        if (s || c === '[a]') continue
      }
      if (/^\[&(?:_|>)a:hover\]$/.test(c)) state = 'hover'
      if (c === '[a]') continue
      const rule = STATE_RULES.find(([re]) => re.test(c))
      const child = childPart(c)
      if (child) sub.push(child)
      else if (rule) {
        if (state === null || state === '') state = rule[1]
      } else if (!NEUTRAL.test(c)) unknown = c
    }
    if (!prop || unknown || x.at.other === '?') {
      problems.push(`? ${x.file} ${h.cls}${!prop ? ` (no grammar property for ${h.utilName})` : unknown ? ` (variant ${unknown})` : ' (no part found)'}`)
      continue
    }
    const part = x.at.part?.startsWith(`${prefix}-`) ? x.at.part.slice(prefix.length + 1) : x.at.part
    const segs = [prefix, part, ...sub, x.at.variant ?? variantFromData, x.at.other, prop, state].filter(Boolean)
    let token = segs.join('-')
    // an existing non-colour token of that name (e.g. a border *width* called `thumb-border`)
    // keeps its name; the colour gets a -color suffix
    if (existingTypes.has(token) && existingTypes.get(token) !== 'color') token += '-color'
    const t = tokens.get(token) ?? { $type: 'color' }
    if (dark) {
      if (t.dark && t.dark !== value) {
        problems.push(`? ${x.file} ${h.cls}: ${token} already has dark value ${t.dark}`)
        continue
      }
      t.dark = value
    } else {
      if (t.light && t.light !== value && (h.utilName === 'fill' || h.utilName === 'stroke')) {
        const alt = token.replace(/-fg(-|$)/, `-${h.utilName === 'fill' ? 'bg' : 'border'}$1`)
        const ta = tokens.get(alt) ?? { $type: 'color' }
        if (!ta.light || ta.light === value) {
          ta.light = value
          tokens.set(alt, ta)
          plan.push({ x, h, token: alt, dark })
          continue
        }
      }
      if (t.light && t.light !== value) {
        problems.push(`? ${x.file} ${h.cls}: ${token} already has value ${t.light}`)
        continue
      }
      t.light = value
    }
    tokens.set(token, t)
    plan.push({ x, h, token, dark })
  }
}

// dark-only tokens keep their `dark:` class; with a light partner the dark class goes away
for (const p of plan) {
  const t = tokens.get(p.token)
  const bang = p.h.util.startsWith('!') ? '!' : ''
  const typed = TYPED[p.h.utilName] ?? 'color:'
  const newUtil = `${bang}${p.h.utilName}-(${typed}--c-${p.token})`
  // dark: classes stay (pointing at the token, which carries the dark value): a
  // `dark:data-checked:` class can outrank another dark class in Tailwind's order
  const chain = p.h.chain
  p.drop = false
  p.newCls = [...chain, newUtil].join(':')
  if (!t.light) {
    t.light = t.dark
    t.darkOnly = true
    delete t.dark
  }
}

// ── report ───────────────────────────────────────────────────────────────────
console.log(`${name}: ${plan.length} colour classes → ${tokens.size} tokens`)
for (const [k, t] of tokens) console.log(`  ${k.padEnd(40)} ${t.light}${t.dark ? `  | dark ${t.dark}` : ''}${t.darkOnly ? '  (dark only)' : ''}`)
for (const p of problems) console.log('  ' + p)
if (dry) process.exit(0)

// ── write JSON ───────────────────────────────────────────────────────────────
const json = existsSync(jsonPath) ? JSON.parse(readFileSync(jsonPath, 'utf8')) : { [name]: {} }
const root = json[prefix]
const has = (o, p) => p.reduce((a, k) => a?.[k], o)
for (const [k, t] of tokens) {
  const rest = k.slice(prefix.length + 1)
  // nest by part/variant when such a group exists already, otherwise flat
  const parts = rest.split('-')
  let node = root
  let i = 0
  while (i < parts.length - 1 && node[parts[i]] && !('$value' in node[parts[i]]) && typeof node[parts[i]] === 'object') node = node[parts[i++]]
  const key = parts.slice(i).join('-')
  if (node[key]?.$value !== undefined) continue // already there
  node[key] = { $type: 'color', $value: t.light, ...(t.dark ? { $extensions: { mode: { dark: t.dark } } } : {}) }
}
writeFileSync(jsonPath, JSON.stringify(json, null, 2) + '\n')

// ── rewrite classes ──────────────────────────────────────────────────────────
for (const f of files) {
  const mine = plan.filter((p) => p.x.file === f)
  if (!mine.length) continue
  let src = readFileSync(path.join(dir, f), 'utf8')
  let rootId = src.match(/import\s+(\w+)\s+from\s+['"]\.\/tokens\.module\.css['"]/)?.[1]
  const ensureTokenImport = () => {
    // inserted at the top later (positions below stay valid while we edit back to front)
    addImport = true
    return 'tokenStyles'
  }
  let addImport = false
  /** cva(…) / cn(…) call or JSX tag around the literal already carries <id>.root */
  const hasRoot = (src, lit) => {
    if (!rootId) return false
    const re = new RegExp(`\\b${rootId}\\.root\\b`)
    if (re.test(lit.body)) return true
    let depth = 0
    let from = 0
    for (let i = lit.start - 1; i >= 0; i--) {
      if (src[i] === ')') depth++
      else if (src[i] === '(' && depth-- === 0) {
        from = i
        break
      }
    }
    // the outermost cva( … ) if the literal sits in one
    const cvaStart = [...src.slice(0, lit.start).matchAll(/cva\(/g)].pop()?.index
    if (cvaStart !== undefined) {
      let d = 0
      let end = cvaStart
      for (let i = cvaStart + 3; i < src.length; i++) {
        if (src[i] === '(') d++
        else if (src[i] === ')' && --d === 0) {
          end = i
          break
        }
      }
      if (end > lit.start) return re.test(src.slice(cvaStart, end))
    }
    let d = 0
    let end = src.length
    for (let i = from; i < src.length; i++) {
      if (src[i] === '(') d++
      else if (src[i] === ')' && --d === 0) {
        end = i
        break
      }
    }
    if (from && /\b(cn|clsx|cx)\s*$/.test(src.slice(Math.max(0, from - 6), from))) return re.test(src.slice(from, end))
    const tagStart = src.lastIndexOf('<', lit.start)
    return re.test(src.slice(tagStart, src.indexOf('>', lit.end) + 1))
  }
  const byLit = Map.groupBy(mine, (p) => p.x.lit.start)
  for (const start of [...byLit.keys()].sort((a, b) => b - a)) {
    const list = byLit.get(start)
    const lit = list[0].x.lit
    let body = lit.body
    for (const p of list) {
      const re = new RegExp(`(^|\\s)${p.h.cls.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}(?=\\s|$)`)
      body = body.replace(re, p.drop ? '$1' : `$1${p.newCls}`)
    }
    body = body.replace(/[ \t]{2,}/g, ' ')
    // the element needs the token class (.root) so --c-* resolves on it
    if (!hasRoot(src, lit)) {
      rootId ??= ensureTokenImport()
      body = body.replace(/\s*$/, (ws) => ` \${${rootId}.root}${ws}`)
      const jsxAttr = /[\w-]=$/.test(src.slice(0, lit.start))
      const tpl = '`' + body.replace(/`/g, '\\`') + '`'
      src = src.slice(0, lit.start) + (jsxAttr ? `{${tpl}}` : tpl) + src.slice(lit.end)
      continue
    }
    src = src.slice(0, lit.start + 1) + body + src.slice(lit.end - 1)
  }
  if (addImport) {
    const imports = [...src.matchAll(/^import[^;]*?from\s+['"][^'"]+['"];?[ \t]*$/gm)]
    const at = imports.length ? imports.at(-1).index + imports.at(-1)[0].length : 0
    const q = src.includes("from '") ? "'" : '"'
    const semi = /from\s+['"][^'"]+['"];/.test(src) ? ';' : ''
    src = src.slice(0, at) + `\nimport tokenStyles from ${q}./tokens.module.css${q}${semi}` + src.slice(at)
  }
  writeFileSync(path.join(dir, f), src)
}
