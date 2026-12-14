#!/usr/bin/env node
/**
 * build-wiki.mjs
 *
 * Generates the LLM wiki: one entry per UI component with
 *   - change history (git log over all files belonging to the component)
 *   - API (exports + cva variants / defaultVariants)
 *   - design tokens (tokens/components/<name>.json)
 *   - docs text + examples (content/docs + registry/default/components)
 *   - full source code (registry/default/ui)
 *
 * Output:
 *   wiki/generated/index.json        list of all entries (website overview)
 *   wiki/generated/<slug>.json       full entry (website detail page)
 *   public/wiki/<slug>.md            full entry as Markdown (for LLMs)
 *   public/wiki/llms.txt             index of all wiki pages (llms.txt format)
 *   public/wiki/llms-full.txt        all entries concatenated
 *
 * Git history: Vercel builds from a shallow clone, so the full history is not
 * available there. History is therefore merged into the committed cache
 * wiki/history.json on every run (local runs fill it, shallow runs reuse it).
 *
 * Usage:
 *   node scripts/build-wiki.mjs
 */

import { execSync } from 'child_process'
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'fs'
import { basename, dirname, join, relative } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..')

const UI_DIR       = join(ROOT, 'registry/default/ui')
const DEMOS_DIR    = join(ROOT, 'registry/default/components')
const DOCS_DIR     = join(ROOT, 'content/docs/(components)')
const TOKENS_DIR   = join(ROOT, 'tokens/components')
const GENERATED    = join(ROOT, 'wiki/generated')
const HISTORY_PATH = join(ROOT, 'wiki/history.json')
const PUBLIC_WIKI  = join(ROOT, 'public/wiki')

const SITE_URL = 'https://toui.dev'
const SOURCE_EXT = /\.(tsx?|css)$/
const SKIP_SOURCE = /\.(stories|test|spec)\.tsx?$/

// ─── fs helpers ───────────────────────────────────────────────────────────────

const read = path => readFileSync(path, 'utf-8')

const readIfExists = path => (existsSync(path) ? read(path) : null)

const isDir = path => existsSync(path) && statSync(path).isDirectory()

const rel = path => relative(ROOT, path)

const listFiles = (dir, filter = () => true) =>
  isDir(dir)
    ? readdirSync(dir)
        .filter(f => !isDir(join(dir, f)) && filter(f))
        .sort()
        .map(f => join(dir, f))
    : []

const titleCase = slug =>
  slug
    .split('-')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')

const languageOf = file => (file.endsWith('.css') ? 'css' : file.endsWith('.ts') ? 'ts' : 'tsx')

// ─── Component discovery ──────────────────────────────────────────────────────

function discoverComponents() {
  return readdirSync(UI_DIR)
    .filter(entry => isDir(join(UI_DIR, entry)) || /\.tsx$/.test(entry))
    .map(entry => entry.replace(/\.tsx$/, ''))
    .filter((slug, i, all) => all.indexOf(slug) === i)
    .sort()
}

// The UI source files of a component: either a folder or a single flat file
function sourceFiles(slug) {
  const dir = join(UI_DIR, slug)
  if (isDir(dir)) return listFiles(dir, f => SOURCE_EXT.test(f) && !SKIP_SOURCE.test(f))
  const flat = join(UI_DIR, `${slug}.tsx`)
  return existsSync(flat) ? [flat] : []
}

// Every path in the repo that belongs to a component (used for git history)
function componentPaths(slug) {
  return [
    join(UI_DIR, slug),
    join(UI_DIR, `${slug}.tsx`),
    join(TOKENS_DIR, `${slug}.json`),
    join(DOCS_DIR, slug),
    join(DEMOS_DIR, slug),
    join(DEMOS_DIR, `${slug}-radix`),
  ].map(rel)
}

// ─── Git history ──────────────────────────────────────────────────────────────

const git = cmd => execSync(`git ${cmd}`, { cwd: ROOT, encoding: 'utf-8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()

function prepareGit() {
  try {
    if (git('rev-parse --is-shallow-repository') === 'true') {
      try {
        git('fetch --unshallow --quiet')
        console.log('  git: unshallowed clone for full history')
      } catch {
        console.log('  git: shallow clone, falling back to wiki/history.json cache')
      }
    }
    return true
  } catch {
    console.log('  git: not available, using wiki/history.json cache only')
    return false
  }
}

function gitHistory(slug) {
  const SEP = '\x1f'
  try {
    // Quote every path; git ignores pathspecs that don't exist only with --, so filter first
    const paths = componentPaths(slug)
      .filter(p => existsSync(join(ROOT, p)))
      .map(p => `"${p}"`)
      .join(' ')
    if (!paths) return []
    const raw = git(`log --no-merges --date=short --format="%H${SEP}%ad${SEP}%an${SEP}%s" -- ${paths}`)
    return raw
      ? raw.split('\n').map(line => {
          const [hash, date, author, subject] = line.split(SEP)
          return { hash, date, author, subject }
        })
      : []
  } catch {
    return []
  }
}

const mergeHistory = (cached = [], live = []) => {
  const byHash = new Map([...cached, ...live].map(c => [c.hash, c]))
  return [...byHash.values()].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
}

// ─── API extraction ───────────────────────────────────────────────────────────

/**
 * Minimal scanner that returns the text of the object literal starting at `start`
 * (which must point at `{`), skipping strings, template literals and comments.
 */
function objectAt(source, start) {
  let depth = 0
  for (let i = start; i < source.length; i++) {
    const ch = source[i]
    if (ch === '/' && source[i + 1] === '/') { i = source.indexOf('\n', i); if (i === -1) break; continue }
    if (ch === '/' && source[i + 1] === '*') { i = source.indexOf('*/', i) + 1; continue }
    if (ch === '"' || ch === "'" || ch === '`') { i = skipString(source, i); continue }
    if (ch === '{') depth++
    if (ch === '}' && --depth === 0) return source.slice(start, i + 1)
  }
  return null
}

function skipString(source, start) {
  const quote = source[start]
  for (let i = start + 1; i < source.length; i++) {
    if (source[i] === '\\') { i++; continue }
    if (quote === '`' && source[i] === '$' && source[i + 1] === '{') {
      const inner = objectAt(source, i + 1)
      i += 1 + (inner ? inner.length - 1 : 0)
      continue
    }
    if (source[i] === quote) return i
  }
  return source.length
}

/** Top-level `key: value` pairs of an object literal text. Values are raw source. */
function topLevelEntries(objectText) {
  const entries = []
  const body = objectText.slice(1, -1)
  let depth = 0
  let segmentStart = 0
  const segments = []
  for (let i = 0; i < body.length; i++) {
    const ch = body[i]
    if (ch === '/' && body[i + 1] === '/') { const n = body.indexOf('\n', i); i = n === -1 ? body.length : n; continue }
    if (ch === '/' && body[i + 1] === '*') { i = body.indexOf('*/', i) + 1; continue }
    if (ch === '"' || ch === "'" || ch === '`') { i = skipString(body, i); continue }
    if ('{[('.includes(ch)) depth++
    if ('}])'.includes(ch)) depth--
    if (ch === ',' && depth === 0) { segments.push(body.slice(segmentStart, i)); segmentStart = i + 1 }
  }
  segments.push(body.slice(segmentStart))

  for (const segment of segments) {
    const match = segment.match(/^\s*(?:\/\/[^\n]*\n\s*)*(['"]?)([\w-]+)\1\s*:\s*([\s\S]*)$/)
    if (match) entries.push({ key: match[2], value: match[3].trim() })
  }
  return entries
}

function extractCvaVariants(source) {
  const results = []
  const cvaRegex = /(?:export\s+)?const\s+(\w+)\s*=\s*cva\(/g
  let match
  while ((match = cvaRegex.exec(source))) {
    const name = match[1]
    // cva calls in this repo always close with a `)` at the start of a line
    const callEnd = source.indexOf('\n)', match.index)
    const variantsIdx = source.indexOf('variants:', match.index)
    if (variantsIdx === -1 || (callEnd !== -1 && variantsIdx > callEnd)) {
      results.push({ name, variants: [], defaults: {} })
      continue
    }
    const variantsObj = objectAt(source, source.indexOf('{', variantsIdx))
    const variants = variantsObj
      ? topLevelEntries(variantsObj).map(({ key, value }) => ({
          name: key,
          options: value.startsWith('{') ? topLevelEntries(objectAt(value, 0) ?? '{}').map(e => e.key) : [],
        }))
      : []

    const defaultsIdx = source.indexOf('defaultVariants:', variantsIdx)
    const defaults = {}
    if (defaultsIdx !== -1 && (callEnd === -1 || defaultsIdx < callEnd)) {
      const defaultsObj = objectAt(source, source.indexOf('{', defaultsIdx))
      for (const { key, value } of topLevelEntries(defaultsObj ?? '{}')) {
        defaults[key] = value.replace(/^['"`]|['"`]$/g, '')
      }
    }
    results.push({ name, variants, defaults })
  }
  return results
}

function extractExports(source) {
  const names = new Set()
  for (const m of source.matchAll(/export\s+(?:default\s+)?(?:async\s+)?(?:function|const|class|interface|type)\s+(\w+)/g)) names.add(m[1])
  for (const m of source.matchAll(/export\s*(?:type\s*)?\{([^}]+)\}/g)) {
    m[1].split(',').map(s => s.trim().split(/\s+as\s+/).pop()).filter(Boolean).forEach(n => names.add(n.replace(/^type\s+/, '')))
  }
  return [...names].sort()
}

function extractApi(files) {
  const exportsByFile = files
    .filter(f => /\.tsx?$/.test(f))
    .map(f => ({ file: rel(f), exports: extractExports(read(f)) }))
    .filter(e => e.exports.length)

  const variants = files
    .filter(f => /\.tsx?$/.test(f))
    .flatMap(f => extractCvaVariants(read(f)).map(v => ({ ...v, file: rel(f) })))
    .filter(v => v.variants.length)

  return { exports: exportsByFile, variants }
}

// ─── Tokens ───────────────────────────────────────────────────────────────────

function flattenTokens(node, path = []) {
  if (node && typeof node === 'object' && '$value' in node) {
    return [{
      name: `--${path.join('-')}`,
      type: node.$type ?? '',
      value: typeof node.$value === 'string' ? node.$value : JSON.stringify(node.$value),
      description: node.$description ?? '',
    }]
  }
  if (!node || typeof node !== 'object') return []
  return Object.entries(node)
    .filter(([key]) => !key.startsWith('$'))
    .flatMap(([key, child]) => flattenTokens(child, [...path, key]))
}

function extractTokens(slug) {
  const raw = readIfExists(join(TOKENS_DIR, `${slug}.json`))
  if (!raw) return []
  try {
    return flattenTokens(JSON.parse(raw))
  } catch {
    return []
  }
}

// ─── Docs ─────────────────────────────────────────────────────────────────────

function parseFrontmatter(content) {
  const match = content.match(/^---\n([\s\S]*?)\n---\n?/)
  if (!match) return { data: {}, body: content }
  const data = Object.fromEntries(
    match[1]
      .split('\n')
      .map(line => line.match(/^(\w+):\s*(.*)$/))
      .filter(Boolean)
      .map(([, key, value]) => [key, value.replace(/^['"]|['"]$/g, '').trim()]),
  )
  return { data, body: content.slice(match[0].length) }
}

function mdxToMarkdown(body) {
  const codeBlocks = []
  return body
    .replace(/```[\s\S]*?```/g, block => `@@CODE_${codeBlocks.push(block) - 1}@@`)
    .replace(/<ExamplePreview[^>]*path="([^"]+)"[^>]*\/>/g, '_Example: `$1`_')
    .replace(/<ComponentPreview[^>]*name="([^"]+)"[^>]*\/>/g, '_Source: `$1`_')
    .replace(/<CliCommands[^>]*name="([^"]+)"[^>]*\/>/g, '`npx shadcn@latest add @toui/$1`')
    .replace(/<\/?[A-Z][^>]*>/g, '')
    .replace(/<\/?[a-z][^>]*>/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/@@CODE_(\d+)@@/g, (_, i) => codeBlocks[Number(i)])
    .trim()
}

function extractDocs(slug) {
  const dir = join(DOCS_DIR, slug)
  return listFiles(dir, f => f.endsWith('.mdx')).map(file => {
    const { data, body } = parseFrontmatter(read(file))
    const name = basename(file, '.mdx')
    return {
      file: rel(file),
      library: data.library ?? 'base',
      title: data.title ?? titleCase(slug),
      description: data.description ?? '',
      href: name === 'index' ? `/docs/${slug}` : `/docs/${slug}/${name}`,
      markdown: mdxToMarkdown(body),
    }
  })
}

// ─── Examples ─────────────────────────────────────────────────────────────────

function extractExamples(slug) {
  return [
    { library: 'base', dir: join(DEMOS_DIR, slug) },
    { library: 'radix', dir: join(DEMOS_DIR, `${slug}-radix`) },
  ].flatMap(({ library, dir }) =>
    listFiles(dir, f => /\.tsx$/.test(f) && !SKIP_SOURCE.test(f)).map(file => ({
      library,
      name: basename(file, '.tsx'),
      file: rel(file),
      code: read(file),
    })),
  )
}

// ─── Markdown output ──────────────────────────────────────────────────────────

const fence = (lang, code) => {
  const ticks = code.includes('```') ? '````' : '```'
  return `${ticks}${lang}\n${code.trimEnd()}\n${ticks}`
}

function toMarkdown(entry) {
  const lines = [`# ${entry.title}`, '']
  if (entry.description) lines.push(`> ${entry.description}`, '')

  lines.push(
    `- Slug: \`${entry.slug}\``,
    `- Libraries: ${entry.libraries.join(', ') || 'n/a'}`,
    `- Last change: ${entry.lastChange ?? 'n/a'}`,
    `- Wiki: ${SITE_URL}/wiki/${entry.slug}`,
    ...entry.docs.map(d => `- Docs (${d.library}): ${SITE_URL}${d.href}`),
    '',
  )

  lines.push('## API', '')
  if (entry.api.exports.length) {
    lines.push('### Exports', '')
    entry.api.exports.forEach(({ file, exports }) => lines.push(`- \`${file}\`: ${exports.map(e => `\`${e}\``).join(', ')}`))
    lines.push('')
  }
  entry.api.variants.forEach(({ name, file, variants, defaults }) => {
    lines.push(`### \`${name}\` (${file})`, '', '| Variant | Options | Default |', '| --- | --- | --- |')
    variants.forEach(v => lines.push(`| \`${v.name}\` | ${v.options.map(o => `\`${o}\``).join(', ')} | ${defaults[v.name] ? `\`${defaults[v.name]}\`` : '–'} |`))
    lines.push('')
  })
  if (!entry.api.exports.length && !entry.api.variants.length) lines.push('_No API information extracted._', '')

  lines.push('## Design Tokens', '')
  if (entry.tokens.length) {
    lines.push('| Token | Type | Value | Description |', '| --- | --- | --- | --- |')
    entry.tokens.forEach(t => lines.push(`| \`${t.name}\` | ${t.type} | \`${t.value}\` | ${t.description.replace(/\|/g, '\\|')} |`))
  } else {
    lines.push('_This component has no design tokens yet._')
  }
  lines.push('')

  lines.push('## Documentation', '')
  if (entry.docs.length) {
    entry.docs.forEach(d => lines.push(`### ${d.title}`, '', d.markdown, ''))
  } else {
    lines.push('_No documentation page._', '')
  }

  lines.push('## Examples', '')
  if (entry.examples.length) {
    entry.examples.forEach(e => lines.push(`### ${e.name} (${e.library})`, '', `\`${e.file}\``, '', fence('tsx', e.code), ''))
  } else {
    lines.push('_No examples._', '')
  }

  lines.push('## Source', '')
  entry.source.forEach(s => lines.push(`### \`${s.file}\``, '', fence(s.language, s.code), ''))

  lines.push('## Change History', '')
  if (entry.history.length) {
    lines.push('| Date | Commit | Author | Change |', '| --- | --- | --- | --- |')
    entry.history.forEach(c => lines.push(`| ${c.date} | \`${c.hash.slice(0, 8)}\` | ${c.author} | ${c.subject.replace(/\|/g, '\\|')} |`))
  } else {
    lines.push('_No recorded changes._')
  }

  return lines.join('\n') + '\n'
}

function toLlmsIndex(entries) {
  return [
    '# Token UI – LLM Wiki',
    '',
    '> One page per Token UI component with API, design tokens, documentation, examples, full source code and change history. Generated on every build.',
    '',
    `- [Full wiki in one file](${SITE_URL}/wiki/llms-full.txt)`,
    '',
    '## Components',
    '',
    ...entries.map(e => `- [${e.title}](${SITE_URL}/wiki/${e.slug}.md)${e.description ? `: ${e.description}` : ''}`),
    '',
  ].join('\n')
}

// ─── Main ─────────────────────────────────────────────────────────────────────

function main() {
  console.log('Building LLM wiki…')

  const hasGit = prepareGit()
  const cache = existsSync(HISTORY_PATH) ? JSON.parse(read(HISTORY_PATH)) : {}

  const entries = discoverComponents().map(slug => {
    const files = sourceFiles(slug)
    const docs = extractDocs(slug)
    const examples = extractExamples(slug)
    const history = mergeHistory(cache[slug], hasGit ? gitHistory(slug) : [])
    const libraries = [
      ...new Set([
        ...files.map(f => basename(f, '.tsx')).filter(n => n === 'base' || n === 'radix'),
        ...docs.map(d => d.library),
      ]),
    ].sort()

    return {
      slug,
      title: docs.find(d => d.library === 'base')?.title ?? docs[0]?.title ?? titleCase(slug),
      description: docs[0]?.description ?? '',
      libraries,
      lastChange: history[0]?.date ?? null,
      api: extractApi(files),
      tokens: extractTokens(slug),
      docs,
      examples,
      source: files.map(f => ({ file: rel(f), language: languageOf(f), code: read(f) })),
      history,
    }
  })

  // Reset generated output so removed components disappear
  rmSync(GENERATED, { recursive: true, force: true })
  rmSync(PUBLIC_WIKI, { recursive: true, force: true })
  mkdirSync(GENERATED, { recursive: true })
  mkdirSync(PUBLIC_WIKI, { recursive: true })

  const index = entries.map(e => ({
    slug: e.slug,
    title: e.title,
    description: e.description,
    libraries: e.libraries,
    lastChange: e.lastChange,
    changes: e.history.length,
    tokens: e.tokens.length,
    examples: e.examples.length,
  }))
  writeFileSync(join(GENERATED, 'index.json'), JSON.stringify(index, null, 2))

  const markdown = entries.map(entry => {
    writeFileSync(join(GENERATED, `${entry.slug}.json`), JSON.stringify(entry))
    const md = toMarkdown(entry)
    writeFileSync(join(PUBLIC_WIKI, `${entry.slug}.md`), md)
    return md
  })

  writeFileSync(join(PUBLIC_WIKI, 'llms.txt'), toLlmsIndex(entries))
  writeFileSync(join(PUBLIC_WIKI, 'llms-full.txt'), markdown.join('\n---\n\n'))

  const history = Object.fromEntries(entries.map(e => [e.slug, e.history]))
  writeFileSync(HISTORY_PATH, JSON.stringify(history, null, 2) + '\n')

  const totalChanges = entries.reduce((sum, e) => sum + e.history.length, 0)
  console.log(`✓ ${entries.length} components, ${totalChanges} history entries → wiki/generated, public/wiki`)
}

main()
