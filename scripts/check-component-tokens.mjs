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
 *   error    a $parts entry has no data-slot="<name>-<part>" in the component
 *   error    a $contexts token sets a --<child>-<token> the child does not define
 *   error    the element rendering a part slot does not carry styles.root
 *            (directly or via a cva whose base contains ${styles.root})
 *   error    token names outside the grammar  --{comp}[-{part}][-{variant}]-{property}[-{state}][-{size}]
 *   error    fixed colour classes (bg-primary, text-muted-foreground, …) and token classes
 *            (bg-(--c-x)) in a tokenised component: rule 2.4, colours are tokens, tokens live in the module
 *            in components that have a token JSON — progress metrics for v2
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
const infos = []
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

// ── $parts: every part has a slot, and that slot recomputes --c-* ───────────
for (const f of readdirSync(path.join(ROOT, 'tokens/components')).filter((x) => x.endsWith('.json'))) {
  const name = f.replace('.json', '')
  const parts = JSON.parse(readFileSync(path.join(ROOT, 'tokens/components', f), 'utf8'))[name]?.$parts
  if (!Array.isArray(parts)) continue
  const dir = `registry/default/ui/${name}/`
  const own = [...contents].filter(([file]) => file.startsWith(dir) && /\.tsx?$/.test(file))
  const rooted = new Set()
  for (const [, text] of own) {
    const decls = [...text.matchAll(/^(?:export\s+)?const\s+(\w+)\s*=/gm)]
    decls.forEach((m, i) => {
      const chunk = text.slice(m.index, decls[i + 1]?.index)
      if (/styles\.root/i.test(chunk)) rooted.add(m[1])
    })
  }
  for (const [, text] of own) {
    for (const m of text.matchAll(/\b(\w+)\s+as\s+(\w+)/g)) if (rooted.has(m[1])) rooted.add(m[2])
  }
  for (const part of parts.flatMap((p) => (typeof p === 'string' ? [p] : Object.keys(p)))) {
    const slots = [`${name}-${part}`, part]
    let found = false
    for (const [file, text] of own) {
      for (const slot of slots) {
        const at = text.search(new RegExp(`(?:data-slot=|slot:\\s*)["']${esc(slot)}["']`))
        if (at < 0) continue
        found = true
        const start = text.lastIndexOf('\nfunction ', at)
        const end = text.indexOf('\nfunction ', at)
        const body = text.slice(start < 0 ? 0 : start, end < 0 ? undefined : end)
        const usesRooted = [...rooted].some((c) => new RegExp(`\\b${c}\\b`).test(body))
        if (!/styles\.root/i.test(body) && !usesRooted) {
          errors.push(`${file}:${text.slice(0, at).split('\n').length}  part "${part}" (${slot}) does not carry styles.root`)
        }
        break
      }
      if (found) break
    }
    if (!found) errors.push(`tokens/components/${f}: part "${part}" has no data-slot="${name}-${part}" in ${dir}`)
  }
}

// ── $contexts: every context token is a public token of an existing child ───
const namesOf = new Map(components.map((c) => [c.name, new Set(c.names)]))
for (const f of readdirSync(path.join(ROOT, 'tokens/components')).filter((x) => x.endsWith('.json'))) {
  const name = f.replace('.json', '')
  const contexts = JSON.parse(readFileSync(path.join(ROOT, 'tokens/components', f), 'utf8'))[name]?.$contexts
  if (!contexts) continue
  for (const [child, group] of Object.entries(contexts)) {
    const childNames = namesOf.get(child)
    if (!childNames) {
      errors.push(`tokens/components/${f}: context "${child}" has no tokens/components/${child}.json`)
      continue
    }
    const keys = []
    collectNames(group, [], keys)
    for (const key of keys) {
      if (!childNames.has(`${child}-${key}`)) errors.push(`tokens/components/${f}: context token --${name}-${child}-${key} sets --${child}-${key}, which ${child} does not define`)
    }
  }
  const dir = `registry/default/ui/${name}`
  const imported = [...contents].some(([file, t]) => file.startsWith(`${dir}/`) && /tokens\.module\.css/.test(t))
  if (!imported) errors.push(`${dir}: tokens.module.css carries $contexts but is never imported (add styles.root to the component)`)
}

// ── naming grammar (error): --{comp}[-{part}][-{variant}]-{property}[-{state}…][-{size}] ─
// property list = the CSS concepts tokens set; states may chain (bg-open-hover)
const PROPS = [
  'height', 'width', 'min-width', 'max-width', 'min-height', 'max-height', 'size', 'thickness', 'length',
  'p', 'px', 'py', 'pt', 'pb', 'ps', 'pe', 'mx', 'my', 'mt', 'mb', 'gap', 'offset', 'indent',
  'radius', 'border-width', 'border', 'bg', 'fg', 'muted-fg', 'placeholder-fg', 'ring', 'ring-offset',
  'shadow', 'shadow-color', 'text', 'weight', 'leading', 'tracking', 'text-transform', 'icon-size',
  'opacity', 'duration', 'ratio',
].join('|')
const STATES = 'hover|active|focus|disabled|readonly|selected|open|invalid|checked'
const SIZES = '2xs|xs|sm|md|lg|xl|2xl'
const GRAMMAR = new RegExp(`^(?:[a-z0-9]+-)*?(?:${PROPS})(?:-(?:${STATES}))*(?:-(?:${SIZES}))?$`)
for (const { name, names } of components) {
  // the JSON's top-level key is the CSS prefix (radio-group.json → --radio-*)
  const top = Object.keys(JSON.parse(readFileSync(path.join(ROOT, 'tokens/components', `${name}.json`), 'utf8')))[0]
  for (const n of names) {
    if (!GRAMMAR.test(n.slice(top.length + 1)))
      errors.push(`tokens/components/${name}.json: --${n} is outside the naming grammar --{comp}[-{part}][-{variant}]-{property}[-{state}][-{size}]`)
  }
}

const SEMANTIC = 'primary|secondary|muted|accent|destructive|foreground|background|card|popover|border|input|ring|success|warning|info|sidebar'
const HARD = new RegExp(`(?<![\\w-])(?:bg|text|border(?:-[trblxyse])?|ring|outline|fill|stroke|divide|placeholder|caret|from|via|to|shadow)-(?:${SEMANTIC})(?:-foreground|-accent|-primary|-border|-ring)?(?:-foreground)?(?![\\w-])`, 'g')
// Rule 2.4 (phase 4 done): in a tokenised component, colours are tokens and every token
// is consumed in <name>.module.css. Comment lines don't count.
const TOKEN_CLASS = /[\w:\[\]&=!./-]*[\w\])!]-\((?:[\w-]+:)?--c-[\w-]+\)/
for (const { name } of components) {
  for (const [file, text] of contents) {
    if (!file.startsWith(`registry/default/ui/${name}/`) || !/\.tsx?$/.test(file)) continue
    text.split('\n').forEach((line, i) => {
      if (/^\s*(\/\/|\*|\/\*)/.test(line)) return
      for (const m of line.match(HARD) ?? []) errors.push(`${file}:${i + 1}  fixed colour class ${m}; make it a token (scripts/colors-to-tokens.mjs)`)
      const t = line.match(TOKEN_CLASS)
      if (t) errors.push(`${file}:${i + 1}  token class ${t[0]} in Tailwind; move it to ${name}.module.css (scripts/tokens-to-module.mjs)`)
    })
  }
}

if (JSON_OUT) {
  console.log(JSON.stringify({ errors, warnings, infos, fixed }, null, 2))
} else {
  if (FIX) console.log(`✔ rewrote ${fixed} occurrence(s) to --c-*`)
  for (const e of errors) console.error(`✖ ${e}`)
  for (const w of warnings) console.warn(`⚠ ${w}`)
  for (const n of infos) console.log(`ℹ ${n}`)
  console.log(`\ncomponent tokens: ${errors.length} error(s), ${warnings.length} warning(s)`)
}
process.exit(errors.length || (STRICT && warnings.length) ? 1 : 0)
