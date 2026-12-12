#!/usr/bin/env node
/**
 * check-component-tokens.mjs
 *
 * Keeps components in sync with tokens/components/*.json.
 *
 * Model: tokens.module.css defines the private  --c-<name>-<token>  on .root
 * (fallback chain  var(--<name>-<token>, <default>) ). Components must only
 * consume the private --c-* form, so that themes / contexts / the themeroller can
 * set the public --<name>-<token> anywhere above the component.
 *
 * Checks
 *   error    a component file uses a public --<name>-<token> instead of --c-…
 *   error    a component has tokens.module.css but never imports it
 *   error    var(--x) / (--x) without fallback where --x is defined nowhere
 *            (project CSS/TS, tokens/output, Tailwind, tw-animate-css,
 *            Base UI *CssVars, sonner)
 *   warning  a token is defined but never consumed as --c-… (nothing reacts to it)
 *
 * Usage
 *   node scripts/check-component-tokens.mjs          report, exit 1 on errors
 *   node scripts/check-component-tokens.mjs --fix    rewrite bare --x → --c-x
 *   node scripts/check-component-tokens.mjs --strict also fail on warnings
 *   node scripts/check-component-tokens.mjs --json   machine readable report
 */

import { readdirSync, readFileSync, writeFileSync, existsSync } from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const args = new Set(process.argv.slice(2))
const FIX = args.has('--fix')
const STRICT = args.has('--strict')
const JSON_OUT = args.has('--json')

const SCAN_DIRS = ['registry/default/ui', 'registry/default/components']
// theming/ holds docs diagrams that quote the public token names on purpose.
const SKIP_FILE = /(^|\/)(tokens\.module\.css|tokens\.css)$|\.stories\.tsx$|^registry\/default\/components\/theming\//

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

function collectNames(node, prefix, out) {
  for (const [key, value] of Object.entries(node)) {
    if (key.startsWith('$') || !value || typeof value !== 'object') continue
    const next = [...prefix, key]
    if ('$value' in value) out.push(next.join('-'))
    else collectNames(value, next, out)
  }
}

function walk(dir, files = [], match = /\.(tsx?|css)$/, skip = SKIP_FILE) {
  const abs = path.join(ROOT, dir)
  if (!existsSync(abs)) return files
  for (const entry of readdirSync(abs, { withFileTypes: true })) {
    const rel = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(rel, files, match, skip)
    else if (match.test(entry.name) && !skip?.test(rel)) files.push(rel)
  }
  return files
}

const components = readdirSync(path.join(ROOT, 'tokens/components'))
  .filter((f) => f.endsWith('.json'))
  .map((f) => {
    const name = f.replace('.json', '')
    const names = []
    collectNames(JSON.parse(readFileSync(path.join(ROOT, 'tokens/components', f), 'utf8')), [], names)
    return { name, names }
  })

const files = SCAN_DIRS.flatMap((d) => walk(d))
const contents = new Map(files.map((f) => [f, readFileSync(path.join(ROOT, f), 'utf8')]))

const errors = []
const warnings = []
let fixed = 0

for (const { name, names } of components) {
  if (!names.length) continue
  const alt = names.map(esc).join('|')
  const bare = new RegExp(`(?<![\\w-])--(${alt})(?![\\w-])`, 'g')
  const priv = new RegExp(`(?<![\\w-])--c-(${alt})(?![\\w-])`, 'g')
  const consumed = new Set()

  for (const [file, text] of contents) {
    const lines = text.split('\n')
    let changed = false
    const next = lines.map((line, i) => {
      if (/^\s*(\*|\/\/|\/\*)/.test(line)) return line
      for (const m of line.matchAll(priv)) consumed.add(m[1])
      const found = line.match(bare)
      if (!found) return line
      if (FIX) {
        changed = true
        fixed++
        return line.replace(bare, '--c-$1')
      }
      errors.push(`${file}:${i + 1}  uses public ${found[0]}; consume --c-… instead (${name})`)
      return line
    })
    if (changed) {
      writeFileSync(path.join(ROOT, file), next.join('\n'))
      contents.set(file, next.join('\n'))
      for (const line of next) for (const m of line.matchAll(priv)) consumed.add(m[1])
    }
  }

  const dir = `registry/default/ui/${name}`
  const moduleCss = path.join(ROOT, dir, 'tokens.module.css')
  if (existsSync(moduleCss)) {
    const imported = [...contents].some(
      ([f, t]) => f.startsWith(`${dir}/`) && /tokens\.module\.css/.test(t),
    )
    if (!imported) errors.push(`${dir}: tokens.module.css is generated but never imported (add styles.root to the component)`)
  } else if (existsSync(path.join(ROOT, dir))) {
    errors.push(`${dir}: tokens.module.css missing — run node sd.config.mjs`)
  }

  const unused = names.filter((n) => !consumed.has(n))
  if (unused.length) warnings.push(`${name}: ${unused.length}/${names.length} tokens not consumed (${unused.slice(0, 6).join(', ')}${unused.length > 6 ? ', …' : ''})`)
}

// ── Undefined custom properties ─────────────────────────────────────────────
const DEF_SOURCES = [
  ...['registry/default', 'app', 'components', 'lib', 'hooks', 'styles', 'tokens/output'].flatMap((d) =>
    walk(d, [], /\.(tsx?|css|mjs)$/, null),
  ),
  'node_modules/tailwindcss/theme.css',
  'node_modules/tw-animate-css/dist/tw-animate.css',
  'node_modules/sonner/dist/index.mjs',
  ...walk('node_modules/@base-ui/react/esm', [], /CssVars\.js$/, null),
]
const defined = new Set()
for (const f of DEF_SOURCES) {
  const abs = path.join(ROOT, f)
  if (!existsSync(abs)) continue
  const t = readFileSync(abs, 'utf8')
  for (const m of t.matchAll(/(--[\w-]+)\s*:/g)) defined.add(m[1])
  for (const m of t.matchAll(/['"`](--[\w-]+)['"`]/g)) defined.add(m[1])
}
for (const [file, text] of contents) {
  if (file.endsWith('tokens.module.css')) continue
  text.split('\n').forEach((line, i) => {
    if (/^\s*(\*|\/\/|\/\*)/.test(line)) return
    for (const m of line.matchAll(/(var\(\s*|\((?:[a-z-]+:)?)(--[\w-]+)\s*([,)])/g)) {
      const [, open, v, end] = m
      if (defined.has(v) || v.startsWith('--tw-')) continue
      if (open.startsWith('var(') && end === ',') continue
      errors.push(`${file}:${i + 1}  ${v} is never defined`)
    }
  })
}

if (JSON_OUT) {
  console.log(JSON.stringify({ errors, warnings, fixed }, null, 2))
} else {
  if (FIX) console.log(`✔ rewrote ${fixed} occurrence(s) to --c-*`)
  for (const e of errors) console.error(`✖ ${e}`)
  for (const w of warnings) console.warn(`⚠ ${w}`)
  console.log(`\ncomponent tokens: ${errors.length} error(s), ${warnings.length} warning(s)`)
}
process.exit(errors.length || (STRICT && warnings.length) ? 1 : 0)
