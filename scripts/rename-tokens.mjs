#!/usr/bin/env node
/**
 * One-off: rename component tokens to the naming grammar
 *   --{comp}[-{part}][-{variant}]-{property}[-{state}][-{size}]
 *
 * Moves JSON keys (tokens/components and tokens/themes `comp.*`) and rewrites every
 * `--old` / `--c-old` reference in source files. No aliases: old names stop working.
 *
 *   node scripts/rename-tokens.mjs [--dry]
 */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { execSync } from 'node:child_process'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')
const DRY = process.argv.includes('--dry')
const SIZES5 = ['xs', 'sm', 'md', 'lg', 'xl']

/** [file, oldPath, newPath] — paths below the top-level key */
const MOVES = [
  ['aspect-ratio', ['default'], ['ratio']],
  ...['circle', 'square', 'rounded'].map((v) => ['avatar', ['radius', v], [`${v}-radius`]]),
  ...['sm', 'md', 'lg'].map((s) => ['badge', ['icon', s], ['icon-size', s]]),
  ...['primary', 'secondary', 'success', 'warning', 'info', 'destructive'].map((v) => ['badge', [v, 'tint'], [v, 'light-fg']]),
  ...SIZES5.map((s) => ['button', ['letter-spacing', s], ['tracking', s]]),
  ...SIZES5.map((s) => ['button', ['px-icon', s], ['icon-px', s]]),
  ...SIZES5.map((s) => ['button', ['icon-only', s], ['icon-only-size', s]]),
  ['hover-card', ['padding'], ['p']],
  ['hover-card', ['text-color'], ['fg']],
  ['input', ['placeholder'], ['placeholder-fg']],
  ['menu', ['content-padding'], ['content-p']],
  ['navigation-menu', ['link-padding'], ['link-p']],
  ['progress', ['color', 'main'], ['main-bg']],
  ['progress', ['color', 'secondary'], ['track-bg']],
  ['resizeable', ['hit-area'], ['hit-area-thickness']],
  ['scroll-area', ['padding'], ['p']],
  ['sidebar', ['width', 'collapsed'], ['collapsed-width']],
  ['sidebar', ['width', 'default'], ['default-width']],
  ['sidebar', ['width', 'mobile'], ['mobile-width']],
  // order matters: free the name "thumb-border" before the colour takes it
  ['slider', ['thumb-border'], ['thumb-border-width']],
  ['slider', ['thumb-border-color'], ['thumb-border']],
  ...['xs', 'sm', 'md', 'lg'].map((s) => ['tabs', ['py-default', s], ['default-py', s]]),
  ['tabs', ['list-p-default', 'md'], ['list-default-p', 'md']],
  ['toast', ['padding'], ['p']],
  ['toast', ['text-title'], ['title-text']],
  ['toast', ['text-desc'], ['description-text']],
  ['tooltip', ['text-color'], ['fg']],
]

/** group vars that set several sizes at once (`--button-letter-spacing sets all sizes`) */
const EXTRA = [['button-letter-spacing', 'button-tracking']]

const prefixOf = (file) => Object.keys(JSON.parse(readFileSync(path.join(ROOT, 'tokens/components', `${file}.json`), 'utf8')))[0]
const pairs = [
  ...MOVES.map(([f, a, b]) => [`${prefixOf(f)}-${a.join('-')}`, `${prefixOf(f)}-${b.join('-')}`]),
  ...EXTRA,
]

// ── JSON moves ───────────────────────────────────────────────────────────────
function move(obj, from, to) {
  let parent = obj
  for (const k of from.slice(0, -1)) parent = parent?.[k]
  const leaf = parent?.[from.at(-1)]
  if (!leaf) return false
  delete parent[from.at(-1)]
  // drop emptied groups
  for (let i = from.length - 1; i > 0; i--) {
    let p = obj
    for (const k of from.slice(0, i - 1)) p = p[k]
    const g = p[from[i - 1]]
    if (g && Object.keys(g).filter((k) => !k.startsWith('$')).length === 0) delete p[from[i - 1]]
    else break
  }
  let t = obj
  for (const k of to.slice(0, -1)) t = t[k] ??= {}
  if (t[to.at(-1)]) throw new Error(`collision: ${to.join('.')}`)
  t[to.at(-1)] = leaf
  return true
}

const jsonChanged = new Map()
for (const [f, a, b] of MOVES) {
  const file = path.join(ROOT, 'tokens/components', `${f}.json`)
  const j = jsonChanged.get(file) ?? JSON.parse(readFileSync(file, 'utf8'))
  const top = Object.keys(j)[0]
  if (!move(j[top], a, b)) throw new Error(`missing: ${f} ${a.join('.')}`)
  jsonChanged.set(file, j)
  // themes: comp.<top>.<path>
  for (const t of readdirSync(path.join(ROOT, 'tokens/themes')).filter((x) => x.endsWith('.json'))) {
    const tf = path.join(ROOT, 'tokens/themes', t)
    const tj = jsonChanged.get(tf) ?? JSON.parse(readFileSync(tf, 'utf8'))
    if (tj.comp?.[top] && move(tj.comp[top], a, b)) jsonChanged.set(tf, tj)
  }
}
// theme group keys (`comp.button.letter-spacing` → `--button-letter-spacing`)
for (const t of readdirSync(path.join(ROOT, 'tokens/themes')).filter((x) => x.endsWith('.json'))) {
  const tf = path.join(ROOT, 'tokens/themes', t)
  const tj = jsonChanged.get(tf) ?? JSON.parse(readFileSync(tf, 'utf8'))
  const b = tj.comp?.button
  if (b?.['letter-spacing']?.$value !== undefined) {
    const entries = Object.entries(b).map(([k, v]) => [k === 'letter-spacing' ? 'tracking' : k, v])
    tj.comp.button = Object.fromEntries(entries)
    jsonChanged.set(tf, tj)
  }
}

// ── text references ──────────────────────────────────────────────────────────
const SKIP = /(^|\/)(public|wiki|\.opencode|registry\/\.cache)\//
const EXT = /\.(tsx?|mjs|css|mdx?|json)$/
const files = execSync('git ls-files', { cwd: ROOT, encoding: 'utf8' })
  .split('\n')
  .filter((f) => f && EXT.test(f) && !SKIP.test(f))
  .map((f) => path.join(ROOT, f))
const esc = (s) => s.replace(/[-]/g, '\\-')
// longest first so `--x-y` is not eaten by `--x`
const sorted = [...pairs].sort((a, b) => b[0].length - a[0].length)
const textChanged = new Map()
for (const file of files) {
  if (file.endsWith('rename-tokens.mjs')) continue
  let text = jsonChanged.has(file) ? JSON.stringify(jsonChanged.get(file), null, 2) + '\n' : readFileSync(file, 'utf8')
  const before = text
  // single pass so a renamed name is never renamed again (slider thumb-border swap)
  const re = new RegExp(`(?<![\\w-])--(c-)?(${sorted.map(([o]) => esc(o)).join('|')})(?![\\w-])`, 'g')
  const map = new Map(pairs)
  text = text.replace(re, (_, c = '', o) => `--${c}${map.get(o)}`)
  if (text !== before || jsonChanged.has(file)) textChanged.set(file, text)
}

for (const [o, n] of pairs) console.log(`${o.padEnd(40)} → ${n}`)
console.log(`\n${textChanged.size} file(s)`)
for (const f of textChanged.keys()) console.log('  ' + path.relative(ROOT, f))
if (!DRY) for (const [f, t] of textChanged) writeFileSync(f, t)
