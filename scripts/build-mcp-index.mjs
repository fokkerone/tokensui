#!/usr/bin/env node
/**
 * build-mcp-index.mjs
 *
 * Bundles everything the MCP server (app/api/mcp/route.ts) serves into one JSON file:
 *   - components from the LLM wiki (wiki/generated, run build-wiki.mjs first)
 *     with tokens parsed by the naming grammar, parts, contexts and install info
 *   - global tokens from tokens/output/tokens.css (light + dark) with descriptions
 *   - themes (JSON source + generated CSS)
 *   - design system guide, getting-started docs, llms.txt files
 *
 * Output: lib/mcp/index.generated.json (git-ignored)
 */

import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execSync } from 'node:child_process'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const OUT = join(ROOT, 'lib/mcp/index.generated.json')
const SITE_URL = 'https://toui.dev'
const REGISTRY = '@toui'

const read = path => readFileSync(join(ROOT, path), 'utf-8')
const readJson = path => JSON.parse(read(path))
const readIfExists = path => (existsSync(join(ROOT, path)) ? read(path) : null)
const list = (dir, ext) =>
  existsSync(join(ROOT, dir)) ? readdirSync(join(ROOT, dir)).filter(f => f.endsWith(ext)).sort() : []

// ─── Naming grammar (same lists as scripts/check-component-tokens.mjs) ───────

const PROPS = [
  'height', 'width', 'min-width', 'max-width', 'min-height', 'max-height', 'size', 'thickness', 'length',
  'p', 'px', 'py', 'pt', 'pb', 'ps', 'pe', 'mx', 'my', 'mt', 'mb', 'gap', 'offset', 'indent',
  'radius', 'border-width', 'border', 'bg', 'fg', 'muted-fg', 'placeholder-fg', 'ring', 'ring-offset',
  'shadow', 'shadow-color', 'text', 'weight', 'leading', 'tracking', 'text-transform', 'icon-size',
  'opacity', 'duration', 'ratio',
].sort((a, b) => b.length - a.length)
const STATES = 'hover|active|focus|disabled|readonly|selected|open|invalid|checked'
const SIZES = '2xs|xs|sm|md|lg|xl|2xl'

const escape = s => s.replace(/[-]/g, '\\-')

/** Splits the part after `--{comp}-` into part / variant / property / states / size. */
function parseTokenName(rest, { parts, variants }) {
  for (const prop of PROPS) {
    const m = rest.match(new RegExp(`^(?:(.+)-)?${escape(prop)}((?:-(?:${STATES}))*)(?:-(${SIZES}))?$`))
    if (!m) continue
    const [, prefix = '', states, size] = m
    const segments = prefix ? prefix.split('-') : []
    let part = null
    for (const p of [...parts].sort((a, b) => b.length - a.length)) {
      if (prefix === p || prefix.startsWith(`${p}-`)) {
        part = p
        segments.splice(0, p.split('-').length)
        break
      }
    }
    // a variant is the last segment(s) before the property: sidebar `menu-button-primary-bg` → primary
    let variant = null
    for (let i = 0; i < segments.length; i++) {
      const candidate = segments.slice(i).join('-')
      if (variants.has(candidate)) {
        variant = candidate
        segments.splice(i)
        break
      }
    }
    return {
      part,
      variant,
      qualifier: segments.join('-') || null,
      property: prop,
      states: states ? states.slice(1).split('-') : [],
      size: size ?? null,
      inGrammar: true,
    }
  }
  return { part: null, variant: null, qualifier: null, property: null, states: [], size: null, inGrammar: false }
}

// ─── Component tokens ────────────────────────────────────────────────────────

const valueOf = v => (typeof v === 'string' ? v : JSON.stringify(v))

function flatten(node, path = [], out = []) {
  if (!node || typeof node !== 'object') return out
  if ('$value' in node) {
    out.push({
      path,
      type: node.$type ?? '',
      value: valueOf(node.$value),
      dark: node.$extensions?.mode?.dark != null ? valueOf(node.$extensions.mode.dark) : null,
      description: node.$description ?? '',
    })
    return out
  }
  for (const [key, child] of Object.entries(node)) {
    if (!key.startsWith('$')) flatten(child, [...path, key], out)
  }
  return out
}

function componentTokens(slug, variantOptions) {
  const raw = readIfExists(`tokens/components/${slug}.json`)
  if (!raw) return { tokens: [], parts: [], contexts: [] }
  const root = JSON.parse(raw)[slug] ?? {}
  const parts = (root.$parts ?? []).flatMap(p => (typeof p === 'string' ? [p] : Object.values(p)))
  const grammar = { parts, variants: variantOptions }

  const tokens = flatten(root, [slug]).map(t => {
    const name = t.path.join('-')
    return {
      name: `--${name}`,
      private: `--c-${name}`,
      type: t.type,
      value: t.value,
      dark: t.dark,
      description: t.description,
      ...parseTokenName(name.slice(slug.length + 1), grammar),
    }
  })

  const contexts = Object.entries(root.$contexts ?? {}).flatMap(([child, group]) =>
    flatten(group, []).map(t => {
      const token = t.path.join('-')
      return {
        child,
        name: `--${slug}-${child}-${token}`,
        sets: `--${child}-${token}`,
        type: t.type,
        value: t.value,
        dark: t.dark,
        description: t.description,
      }
    }),
  )

  return { tokens, parts: root.$parts ?? [], contexts }
}

// ─── Components (from the wiki) ──────────────────────────────────────────────

const registry = readJson('registry.json')
const registryNames = new Set(registry.items.map(i => i.name))

function install(slug, examples) {
  const name = [`${slug}-base`, slug].find(n => registryNames.has(n))
  if (!name) return null
  const item = registry.items.find(i => i.name === name)
  return {
    command: `npx shadcn@latest add ${REGISTRY}/${name}`,
    url: `${SITE_URL}/r/${name}.json`,
    dependencies: item.dependencies ?? [],
    registryDependencies: item.registryDependencies ?? [],
    files: item.files.map(f => f.target ?? f.path),
    examples: examples
      .map(e => [`${name}-${e}`, `${slug}-${e}`].find(n => registryNames.has(n)))
      .filter(Boolean)
      .map(n => `npx shadcn@latest add ${REGISTRY}/${n}`),
  }
}

function buildComponents() {
  if (!existsSync(join(ROOT, 'wiki/generated/index.json'))) {
    throw new Error('wiki/generated is missing, run node scripts/build-wiki.mjs first')
  }
  return readJson('wiki/generated/index.json').map(({ slug }) => {
    const w = readJson(`wiki/generated/${slug}.json`)
    const variantOptions = new Set(
      (w.api?.variants ?? []).flatMap(v => v.variants.filter(x => x.name === 'variant').flatMap(x => x.options)),
    )
    const { tokens, parts, contexts } = componentTokens(slug, variantOptions)
    const examples = w.examples.filter(e => e.library === 'base')
    return {
      slug,
      title: w.title,
      description: w.description,
      category: existsSync(join(ROOT, `content/docs/(components)/${slug}`)) ? 'component' : 'other',
      href: `${SITE_URL}/docs/${slug}`,
      wiki: `${SITE_URL}/wiki/${slug}.md`,
      lastChange: w.lastChange,
      api: w.api,
      parts,
      tokens,
      contexts,
      docs: w.docs.map(d => ({ title: d.title, href: `${SITE_URL}${d.href}`, library: d.library, markdown: d.markdown })),
      examples: examples.map(e => ({ name: e.name, file: e.file, code: e.code })),
      source: w.source.map(s => ({ file: s.file, language: s.language, code: s.code })),
      history: w.history.slice(0, 20).map(h => ({ date: h.date, subject: h.subject, hash: h.hash.slice(0, 8) })),
      install: install(slug, examples.map(e => e.name)),
    }
  })
}

// ─── Global tokens (tokens/output/tokens.css is the source of truth) ─────────

function cssBlock(css, selector) {
  const start = css.indexOf(`${selector} {`)
  if (start < 0) return {}
  const end = css.indexOf('\n}', start)
  const vars = {}
  for (const m of css.slice(start, end).matchAll(/^\s*(--[\w-]+):\s*([^;]+);/gm)) vars[m[1]] = m[2].trim()
  return vars
}

function buildGlobalTokens() {
  const css = read('tokens/output/tokens.css')
  // scales (--components-*, --radius-*) live in the non-inline @theme block
  const light = { ...cssBlock(read('tokens/output/tokens.theme.css'), '@theme'), ...cssBlock(css, ':root') }
  const dark = cssBlock(css, '.dark')

  const meta = new Map()
  for (const dir of ['tokens/base', 'tokens/semantic']) {
    for (const file of list(dir, '.json')) {
      const group = `${basename(dir)}/${basename(file, '.json')}`
      for (const t of flatten(readJson(`${dir}/${file}`))) {
        meta.set(`--${t.path.join('-')}`, { group, type: t.type, description: t.description })
      }
    }
  }

  const groupOf = name =>
    meta.get(name)?.group ??
    (name.startsWith('--components-')
      ? 'semantic/scale'
      : /^--(font|text|leading|line-height|tracking)-/.test(name)
        ? 'semantic/typography'
        : /^--[a-z]+-\d+$/.test(name)
          ? 'base/palette'
          : 'other')

  return Object.entries(light).map(([name, value]) => ({
    name,
    group: groupOf(name),
    type: meta.get(name)?.type ?? '',
    value,
    dark: dark[name] ?? null,
    description: meta.get(name)?.description ?? '',
  }))
}

// ─── Themes ──────────────────────────────────────────────────────────────────

function buildThemes() {
  const named = list('tokens/themes', '.json').map(file => {
    const name = basename(file, '.json')
    const json = readJson(`tokens/themes/${file}`)
    const overrides = flatten(Object.fromEntries(Object.entries(json).filter(([k]) => k !== 'comp' && k !== 'context')))
    const comp = flatten(json.comp ?? {})
    return {
      name,
      description: json.$description ?? '',
      apply: `<html data-theme="${name}">`,
      overrides: overrides.map(t => ({ name: `--${t.path.join('-')}`, value: t.value, dark: t.dark })),
      componentOverrides: comp.map(t => ({ name: `--${t.path.join('-')}`, value: t.value, dark: t.dark })),
      contexts: Object.entries(json.context ?? {}).flatMap(([slot, group]) =>
        flatten(group.comp ?? {}).map(t => ({ slot, name: `--${t.path.join('-')}`, value: t.value, dark: t.dark })),
      ),
      json,
      css: readIfExists(`tokens/output/themes/${name}.css`) ?? '',
    }
  })
  const defaults = {
    name: 'default',
    description: 'The base theme: semantic tokens without a data-theme attribute.',
    apply: 'no data-theme attribute',
    overrides: [],
    componentOverrides: [],
    contexts: [],
    json: {},
    css: '',
  }
  return [defaults, ...named]
}

// ─── Docs ────────────────────────────────────────────────────────────────────

function mdxToMarkdown(content) {
  const match = content.match(/^---\n([\s\S]*?)\n---\n?/)
  const data = Object.fromEntries(
    (match?.[1] ?? '')
      .split('\n')
      .map(line => line.match(/^(\w+):\s*(.*)$/))
      .filter(Boolean)
      .map(([, k, v]) => [k, v.replace(/^['"]|['"]$/g, '').trim()]),
  )
  const body = match ? content.slice(match[0].length) : content
  const code = []
  const markdown = body
    .replace(/```[\s\S]*?```/g, block => `@@CODE_${code.push(block) - 1}@@`)
    .replace(/<ExamplePreview[^>]*path="([^"]+)"[^>]*\/>/g, '_Example: `$1`_')
    .replace(/<\/?[A-Za-z][^>]*>/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/@@CODE_(\d+)@@/g, (_, i) => code[Number(i)])
    .trim()
  return { title: data.title ?? '', description: data.description ?? '', markdown }
}

function buildGuides() {
  const dir = 'content/docs/(getting-started)'
  return list(dir, '.mdx').map(file => {
    const slug = basename(file, '.mdx')
    return { slug, href: `${SITE_URL}/docs/${slug}`, ...mdxToMarkdown(read(`${dir}/${file}`)) }
  })
}

// ─── Main ────────────────────────────────────────────────────────────────────

const gitSha = (() => {
  try {
    return process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 8) ?? execSync('git rev-parse --short=8 HEAD', { cwd: ROOT }).toString().trim()
  } catch {
    return null
  }
})()

const index = {
  generatedAt: new Date().toISOString(),
  commit: gitSha,
  site: SITE_URL,
  designSystem: read('lib/mcp/design-system.md'),
  components: buildComponents(),
  globalTokens: buildGlobalTokens(),
  themes: buildThemes(),
  guides: buildGuides(),
  llms: {
    site: readIfExists('public/llms.txt') ?? '',
    wiki: readIfExists('public/wiki/llms.txt') ?? '',
  },
}

mkdirSync(dirname(OUT), { recursive: true })
writeFileSync(OUT, JSON.stringify(index))

const tokenCount = index.components.reduce((n, c) => n + c.tokens.length, 0)
console.log(
  `MCP index: ${index.components.length} components, ${tokenCount} component tokens, ` +
    `${index.globalTokens.length} global tokens, ${index.themes.length} themes, ${index.guides.length} guides ` +
    `(${(JSON.stringify(index).length / 1024 / 1024).toFixed(1)} MB)`,
)
