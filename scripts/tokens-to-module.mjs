#!/usr/bin/env node
/**
 * tokens-to-module.mjs — move token classes of a component into its CSS module.
 *
 *   node scripts/tokens-to-module.mjs <component> [--dry]
 *
 * Rule (PLAN-TOKENS-V2.md 2.4): everything a component token can override lives in
 * `<name>.module.css`; plain Tailwind classes without a token stay Tailwind.
 *
 * Every class that reads a `--c-*` token (`bg-(--c-card-bg)`, `hover:bg-(--c-x)`,
 * `focus-visible:ring-(--c-button-ring)` …) is compiled by Tailwind itself, so the
 * module rule is exactly what the utility produced (media queries, `--tw-*` ring and
 * shadow composition, `space-*` selectors). The class is then replaced by a module class
 * named after where it sat: cva base → `header`, cva variant → `headerOutline`,
 * size → `headerSizeSm`, JSX element → its data-slot.
 *
 * Rules land in `@layer components`, so Tailwind utilities (and `className`) still win.
 * Rerunning replaces the generated block between the markers.
 */
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'fs'
import path from 'path'
import { createRequire } from 'module'

const ROOT = process.cwd()
const [name, ...flags] = process.argv.slice(2)
const dry = flags.includes('--dry')
if (!name) {
  console.error('usage: tokens-to-module.mjs <component> [--dry]')
  process.exit(2)
}

const twn = await import(path.join(ROOT, 'node_modules/.pnpm/@tailwindcss+node@4.3.0/node_modules/@tailwindcss/node/dist/index.mjs'))
const require = createRequire(import.meta.url)
const { twMerge } = require(path.join(ROOT, 'node_modules/tailwind-merge'))

const dir = path.join(ROOT, 'registry/default/ui', name)
const moduleFile = `${name}.module.css`
const modulePath = path.join(dir, moduleFile)
const files = readdirSync(dir, { recursive: true })
  .map(String)
  .filter((f) => /\.tsx?$/.test(f) && !/\.(stories|test)\.tsx?$/.test(f))

const camel = (s) => s.replace(/[-_ ]+(\w)/g, (_, c) => c.toUpperCase()).replace(/[^\w]/g, '')
const pascal = (s) => (s ? camel(s)[0].toUpperCase() + camel(s).slice(1) : '')

// ── string literals ───────────────────────────────────────────────────────────
/** Finds "…", '…' and `…` literals (template expressions kept as atoms). */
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

/** Whitespace tokens, `${…}` atoms kept whole */
function tokens(body) {
  const out = []
  let cur = ''
  let depth = 0
  for (let i = 0; i < body.length; i++) {
    const c = body[i]
    if (c === '$' && body[i + 1] === '{') depth++
    if (c === '}' && depth) depth--
    if (/\s/.test(c) && !depth) {
      if (cur) out.push(cur)
      cur = ''
    } else cur += c
  }
  if (cur) out.push(cur)
  return out
}

// --also=text-sm,… : plain classes to move as well (when another component's classes must be able to beat them)
const also = new Set((flags.find((f) => f.startsWith('--also='))?.slice(7) ?? '').split(',').filter(Boolean))
const isTokenClass = (t) => also.has(t) || (t.includes('--c-') && !t.startsWith('var(') && !t.startsWith('${') && !t.includes('${'))

// ── where a literal sits → module class name ────────────────────────────────
function contextName(src, lit) {
  const before = src.slice(0, lit.start)
  // cva(…) call that contains the literal
  const cvaRe = /(?:const|let)\s+(\w+)\s*=\s*cva\(/g
  let cva = null
  for (const m of before.matchAll(cvaRe)) cva = m
  if (cva) {
    // still inside that call? count parens from the call to the literal
    let depth = 0
    const from = cva.index + cva[0].length - 1
    let inside = true
    for (let i = from; i < lit.start; i++) {
      const c = src[i]
      if (c === '(') depth++
      else if (c === ')' && --depth === 0) {
        inside = false
        break
      }
    }
    if (inside) {
      const part = cva[1].replace(/Variants$/, '').replace(new RegExp(`^${camel(name)}`, 'i'), '') || camel(name)
      const base = camel(part[0].toLowerCase() + part.slice(1))
      const seg = src.slice(from, lit.start)
      // key directly before the literal, and the object key one level up
      const key = seg.match(/["']?([\w-]+)["']?\s*:\s*$/)?.[1]
      if (!key) return base
      // walk back to find the enclosing object's key
      let d = 0
      for (let i = seg.length - 1; i >= 0; i--) {
        const c = seg[i]
        if (c === '}') d++
        else if (c === '{') {
          if (d === 0) {
            const group = seg.slice(0, i).match(/["']?([\w-]+)["']?\s*:\s*$/)?.[1]
            if (group === 'variant') return base + pascal(key)
            if (group && group !== 'variants') return base + pascal(group) + pascal(key)
            break
          }
          d--
        }
      }
      if (key === 'className' || key === 'class') return base + 'Compound'
      return base + pascal(key)
    }
  }
  // JSX: the opening tag around the literal
  const tagStart = before.lastIndexOf('<')
  const tagText = src.slice(tagStart, src.indexOf('>', lit.end) + 1)
  const slot = tagText.match(/data-slot=["']([\w-]+)["']/)?.[1]
  if (slot) {
    const rest = slot === name ? '' : slot.startsWith(`${name}-`) ? slot.slice(name.length + 1) : slot
    return rest ? camel(rest) : camel(name)
  }
  const constName = before.match(/(?:const|let)\s+(\w+)\s*=\s*$/)?.[1]
  if (constName) return camel(constName.replace(/(Classes|Class|Styles)$/, '').replace(new RegExp(`^${camel(name)}`, 'i'), '') || constName).replace(/^./, (c) => c.toLowerCase())
  const fnName = [...before.matchAll(/function\s+(\w+)/g)].pop()?.[1]
  const fn = fnName ? camel(fnName.replace(new RegExp(`^${pascal(name)}`), '') || fnName) : camel(name)
  const fnBase = fn[0].toLowerCase() + fn.slice(1)
  // element without data-slot: an icon component → its name, an html tag → function + tag
  const tag = tagStart >= 0 && /^<[\w.]+/.test(tagText) && !tagText.slice(0, tagText.indexOf(lit.body)).includes('</') ? tagText.match(/^<([\w.]+)/)[1].split('.').pop() : null
  if (tag) return /^[A-Z]/.test(tag) ? tag[0].toLowerCase() + tag.slice(1) : fnBase + pascal(tag)
  const key = before.match(/["']?([\w-]+)["']?\s*:\s*$/)?.[1]
  if (key) return camel(key)
  return fnBase
}

/** literal sits inside cn(…)/clsx(…)/cx(…) — only then may several strings share one class */
const inClassCall = (src, pos) => /\b(cn|clsx|cx|twMerge)\s*$/.test(src.slice(Math.max(0, callStart(src, pos) - 12), callStart(src, pos)))

/** `inset && "…"` → Inset, `variant === "destructive" && "…"` → Destructive, `!open && "…"` → NotOpen */
function condition(src, lit) {
  const before = src.slice(Math.max(0, lit.start - 120), lit.start)
  const eq = before.match(/(\w+)\s*===?\s*["']([\w-]+)["']\s*&&\s*$/)
  if (eq) return pascal(eq[2])
  const flag = before.match(/(!?)([\w.]+)\s*&&\s*$/)
  if (flag) return (flag[1] ? 'Not' : '') + pascal(flag[2].split('.').pop())
  return ''
}

/** start of the innermost call `(` that encloses pos (strings skipped roughly) */
function callStart(src, pos) {
  let depth = 0
  for (let i = pos - 1; i >= 0; i--) {
    const c = src[i]
    if (c === ')') depth++
    else if (c === '(') {
      if (depth === 0) return i
      depth--
    }
  }
  return 0
}

// ── collect ──────────────────────────────────────────────────────────────────
const edits = [] // { file, lit, keep, moved, cls }
const groups = new Map() // cls → candidates[] (in source order)
const allCandidates = new Set()
for (const f of files) {
  const src = readFileSync(path.join(dir, f), 'utf8')
  for (const lit of literals(src)) {
    if (!lit.body.includes('--c-') && ![...also].some((a) => lit.body.includes(a))) continue
    const toks = tokens(lit.body)
    const moved = toks.filter(isTokenClass)
    if (!moved.length) continue
    moved.forEach((c) => allCandidates.add(c))
    edits.push({ file: f, src, lit, toks, moved })
  }
}

// ── compile with Tailwind ─────────────────────────────────────────────────────
const globals = readFileSync(path.join(ROOT, 'styles/globals.css'), 'utf8')
const compiler = await twn.compile(globals, { base: path.join(ROOT, 'styles'), onDependency() {} })
const plainCandidates = new Set(edits.flatMap((e) => e.toks.filter((t) => !t.includes('${') && !e.moved.includes(t))))
const built = compiler.build([...allCandidates, ...plainCandidates])
const layer = built.slice(built.indexOf('@layer utilities'))

/** top-level rules inside `@layer utilities { … }`, in Tailwind order */
function topRules(css) {
  const open = css.indexOf('{')
  const rules = []
  let depth = 0
  let start = open + 1
  for (let i = open + 1; i < css.length; i++) {
    if (css[i] === '{') depth++
    else if (css[i] === '}') {
      if (depth === 0) break
      if (--depth === 0) {
        rules.push(css.slice(start, i + 1).trim())
        start = i + 1
      }
    }
  }
  return rules
}
const ruleOf = new Map()
const order = []
for (const r of topRules(layer)) {
  const sel = r.slice(0, r.indexOf('{')).trim()
  ruleOf.set(sel, r)
  order.push(sel)
}
// CSS-escape like Tailwind does
const esc = (c) => '.' + c.replace(/[^\w-]/g, (m) => '\\' + m).replace(/^(\d)/, '\\3$1 ')
const compiled = (c) => ruleOf.get(esc(c))

const unknown = [...allCandidates].filter((c) => !compiled(c))
const rank = (c) => order.indexOf(esc(c))
/** property families a utility sets: `rounded-s-2` → border-radius, `px-2` → padding */
function families(c) {
  const r = compiled(c)
  if (!r) return new Set()
  const out = new Set()
  for (const [, p] of r.matchAll(/(?:^|[\s{;])([\w-]+)\s*:(?![^{]*\{)/g)) {
    if (p.startsWith('--tw-') && !/^--tw-(ring|shadow|inset)/.test(p)) continue
    const f = /radius$/.test(p) ? 'border-radius'
      : /^border.*color$/.test(p) ? 'border-color'
      : /^border.*width$/.test(p) ? 'border-width'
      : /^(padding|margin|inset)/.test(p) ? p.split('-')[0]
      : /gap$/.test(p) ? 'gap'
      : /^--tw-(ring|shadow|inset)|^box-shadow$/.test(p) ? 'box-shadow'
      : /^(width|height|size)$/.test(p) ? p
      : p
    out.add(f)
  }
  return out
}

// components from other ui folders: classes passed to them must beat their own module rules
const foreignTags = new Set()
for (const f of files) {
  const src = readFileSync(path.join(dir, f), 'utf8')
  for (const m of src.matchAll(/import\s*\{([^}]+)\}\s*from\s*["']@\/registry\/default\/ui\/([\w-]+)\//g))
    if (m[2] !== name) m[1].split(',').map((x) => x.trim().split(/\s+as\s+/).pop()).filter(Boolean).forEach((t) => foreignTags.add(t))
}
function onForeign(src, lit) {
  const before = src.slice(0, lit.start)
  const tagStart = before.lastIndexOf('<')
  if (tagStart < 0) return false
  const tag = src.slice(tagStart).match(/^<([\w.]+)/)?.[1]
  const closed = before.slice(tagStart).includes('>') && !/=\{[^}]*$/.test(before.slice(tagStart))
  return Boolean(tag && foreignTags.has(tag) && !closed)
}

// ── names, replacements ──────────────────────────────────────────────────────
const used = new Map() // cls → signature (to keep names unique)
const keeps = new Map() // cls → plain classes left on the element
const foreign = new Set() // classes set on another component's element
const warnings = []
for (const e of edits) {
  e.moved = e.moved.filter((c) => compiled(c))
  if (!e.moved.length) continue
  const cond = condition(e.src, e.lit)
  let cls = contextName(e.src, e.lit) + cond
  // unconditional strings of one cn(…) call share a class; conditional ones get their own
  const shared = !cond && inClassCall(e.src, e.lit.start)
  const sig = shared ? `${e.file}:${callStart(e.src, e.lit.start)}` : `${e.file}:${e.lit.start}`
  if (shared && used.get(cls) === sig) {
    groups.get(cls).push(...e.moved)
    e.cls = cls
    e.merged = true
  } else {
    for (let n = 2; used.has(cls) && used.get(cls) !== sig; n++) cls = cls.replace(/\d+$/, '') + n
    used.set(cls, sig)
    e.cls = cls
    groups.set(cls, e.moved)
  }
  // plain classes tailwind-merge drops in this string never applied; once the token class has
  // moved to the module they would start to win, so they go (`leading-none text-(length:--c-x)`)
  const plain = e.toks.filter((t) => !t.includes('${'))
  const survivors = new Set(twMerge(plain.join(' ')).split(' '))
  e.dead = plain.filter((t) => !e.moved.includes(t) && !survivors.has(t))
  for (const d of e.dead) warnings.push(`${cls}: dropped "${d}" (tailwind-merge removed it before)`)
  // a plain class that sets the same property and came earlier in Tailwind's order used to lose
  // against the token class; as a utility it would now always win, so it moves along
  for (let changed = true; changed; ) {
    changed = false
    for (const p of e.toks) {
      if (p.includes('${') || e.moved.includes(p) || e.dead.includes(p) || !compiled(p)) continue
      const fp = families(p)
      const loses = e.moved.some((t) => rank(p) < rank(t) && [...families(t)].some((f) => fp.has(f)))
      if (loses) {
        e.moved.push(p)
        if (!groups.get(cls).includes(p)) groups.get(cls).push(p)
        warnings.push(`${cls}: moved "${p}" along (same property, used to lose against a token class)`)
        changed = true
      }
    }
  }
  if (onForeign(e.src, e.lit)) foreign.add(cls)
  const rest = e.toks.filter((t) => !e.moved.includes(t) && !e.dead.includes(t))
  keeps.set(cls, [...(keeps.get(cls) ?? []), ...rest])
}
const live = edits.filter((e) => e.cls)

// ── CSS ──────────────────────────────────────────────────────────────────────
let nested = ''
for (const [cls, cands] of groups) {
  for (const c of [...cands].sort((a, b) => rank(a) - rank(b))) {
    let r = compiled(c)
    // Tailwind's helper vars leak into utilities that read them: `text-xs` uses --tw-leading,
    // so a consumer's `text-xs` would pick up the token's line height (tailwind-merge used to
    // drop the token class instead). Keep them only where the element's own font-size needs them.
    const ownSize = (keeps.get(cls) ?? []).some((k) => /^text-(xs|sm|base|lg|xl|\dxl)$/.test(k))
    r = r.replace(/\n\s*--tw-font-weight:[^;]+;/g, '')
    if (!ownSize) r = r.replace(/\n\s*--tw-(leading|tracking):[^;]+;/g, '')
    // doubled selector: beats the other component's own module rules (same layer)
    nested += (foreign.has(cls) ? `.${cls}.${cls}` : `.${cls}`) + r.slice(r.indexOf('{')) + '\n'
  }
}
// classes in variant selectors (.dark, .group/x, .peer) are global, not this module's
const locals = new Set(groups.keys())
const flat = twn
  .optimize(nested, { minify: false })
  .code.trim()
  .split('\n')
  .map((line) =>
    /\{\s*$/.test(line) && !/^\s*@/.test(line)
      ? line.replace(/(:global\()?\.((?:\\.|[\w-])+)/g, (m, g, n) => (g || locals.has(n) ? m : `:global(.${n})`))
      : line,
  )
  .join('\n')
const indent = flat
  .split('\n')
  .map((l) => (l ? '  ' + l : l))
  .join('\n')
const START = '/* tokens-to-module: start (generated, rerun the script instead of editing) */'
const END = '/* tokens-to-module: end */'
const block = `${START}\n@layer components {\n${indent}\n}\n${END}\n`

let css = existsSync(modulePath) ? readFileSync(modulePath, 'utf8') : `/* ${name}: styles driven by --c-${name}-* tokens. Plain Tailwind classes stay in the components. */\n\n`
const LAYERS = '@layer theme, base, tokens, component-tokens, theme-overrides, components, utilities;'
if (!css.includes(LAYERS)) css = `/* Layer order (same as styles/globals.css): repeated here because the bundler may load this file before globals.css. */\n${LAYERS}\n\n` + css
if (css.includes(START)) css = css.slice(0, css.indexOf(START)) + block + css.slice(css.indexOf(END) + END.length + 1)
else css = css.trimEnd() + '\n\n' + block

// ── source edits ─────────────────────────────────────────────────────────────
const byFile = Object.groupBy(live, (e) => e.file)
const changed = []
for (const [f, list] of Object.entries(byFile)) {
  let src = list[0].src
  // module import identifier
  const imp = src.match(new RegExp(`import\\s+(\\w+)\\s+from\\s+['"]\\./${moduleFile.replace('.', '\\.')}['"]`))
  let id = imp?.[1]
  if (!id) {
    id = /\blocal\b/.test(src) ? `${camel(name)}Css` : 'local'
  }
  for (const e of [...list].sort((a, b) => b.lit.start - a.lit.start)) {
    const keep = e.toks.filter((t) => !e.moved.includes(t) && !(e.dead ?? []).includes(t))
    const body = [...keep, e.merged ? null : `\${${id}.${e.cls}}`].filter(Boolean).join(' ')
    const jsxAttr = /[\w-]=$/.test(src.slice(0, e.lit.start))
    if (!body && !jsxAttr) {
      // a string that only held token classes: drop it from the cn(…) arguments
      const after = src.slice(e.lit.end).match(/^\s*,[ \t]*\n?[ \t]*/)?.[0] ?? ''
      const lineStart = src.lastIndexOf('\n', e.lit.start - 1) + 1
      const onlyOnLine = /^\s*$/.test(src.slice(lineStart, e.lit.start)) && after.includes('\n')
      src = onlyOnLine
        ? src.slice(0, lineStart) + src.slice(e.lit.end + after.indexOf('\n') + 1)
        : src.slice(0, e.lit.start) + src.slice(e.lit.end + after.length)
      continue
    }
    // `'… ' + styles.root`: keep the spaces that separate concatenated class strings
    const concatAfter = /^\s*\+/.test(src.slice(e.lit.end))
    const concatBefore = /\+\s*$/.test(src.slice(0, e.lit.start))
    const lead = concatBefore ? e.lit.body.match(/^\s*/)[0] || ' ' : ''
    const trail = concatAfter ? e.lit.body.match(/\s*$/)[0] || ' ' : ''
    const only = body === `\${${id}.${e.cls}}` && !lead && !trail
    const expr = only ? `${id}.${e.cls}` : `\`${lead}${body}${trail}\``
    const repl = jsxAttr ? `{${expr}}` : expr
    src = src.slice(0, e.lit.start) + repl + src.slice(e.lit.end)
  }
  if (!imp) {
    // after the last import statement
    const imports = [...src.matchAll(/^import[^;]*?from\s+['"][^'"]+['"];?[ \t]*$/gm)]
    const at = imports.length ? imports.at(-1).index + imports.at(-1)[0].length : 0
    const q = src.includes("from '") ? "'" : '"'
    const semi = /from\s+['"][^'"]+['"];/.test(src) ? ';' : ''
    src = src.slice(0, at) + `\nimport ${id} from ${q}./${moduleFile}${q}${semi}` + src.slice(at)
  }
  changed.push([f, src])
}

console.log(`${name}: ${allCandidates.size} token classes → ${groups.size} module classes in ${moduleFile}`)
for (const [cls, c] of groups) console.log(`  .${cls}  ${c.join(' ')}`)
if (unknown.length) console.log(`  not compiled (left as is): ${unknown.join(' ')}`)
for (const w of warnings) console.log(`  ! ${w}`)
if (dry) {
  console.log('\n' + block)
  process.exit(0)
}
writeFileSync(modulePath, css)
for (const [f, src] of changed) writeFileSync(path.join(dir, f), src)
