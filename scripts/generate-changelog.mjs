#!/usr/bin/env node
/**
 * generate-changelog.mjs
 *
 * Generates a single versioned changelog entry from merged PRs on `main`,
 * prompts for a semver bump, updates package.json, and prepends the entry
 * to content/docs/(getting-started)/changelog.mdx.
 *
 * Usage:
 *   node scripts/generate-changelog.mjs              # interactive semver prompt
 *   node scripts/generate-changelog.mjs --dry-run    # preview, no writes
 *   node scripts/generate-changelog.mjs --patch      # non-interactive patch bump
 *   node scripts/generate-changelog.mjs --minor      # non-interactive minor bump
 *   node scripts/generate-changelog.mjs --major      # non-interactive major bump
 *   node scripts/generate-changelog.mjs --all        # reprocess all PRs (ignores cursor)
 *   node scripts/generate-changelog.mjs --limit 5    # max 5 PRs
 *   node scripts/generate-changelog.mjs --branch feat/my-branch
 */

import { execSync } from 'child_process'
import { readFileSync, writeFileSync, existsSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'
import * as readline from 'readline'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..')

// ─── Paths ────────────────────────────────────────────────────────────────────

const CHANGELOG_PATH = join(ROOT, 'content/docs/(getting-started)/changelog.mdx')
const CURSOR_PATH    = join(ROOT, '.changelog-cursor')
const PKG_PATH       = join(ROOT, 'package.json')

// ─── CLI args ─────────────────────────────────────────────────────────────────

const args      = process.argv.slice(2)
const isDryRun  = args.includes('--dry-run')
const ignoreAll = args.includes('--all')
const branchIdx = args.indexOf('--branch')
const branch    = branchIdx !== -1 ? args[branchIdx + 1] : 'main'
const limitIdx  = args.indexOf('--limit')
const limit     = limitIdx !== -1 ? parseInt(args[limitIdx + 1], 10) : Infinity

// Non-interactive bump flags
const forcePatch = args.includes('--patch')
const forceMinor = args.includes('--minor')
const forceMajor = args.includes('--major')

// ─── Git helpers ──────────────────────────────────────────────────────────────

function git(cmd) {
  return execSync(cmd, { cwd: ROOT, encoding: 'utf-8' }).trim()
}

/** Returns all merge commits on `branch` since `since`, newest first */
function getMergeCommits(since) {
  const range = since ? `${since}..${branch}` : branch
  let raw
  try {
    raw = git(`git log ${range} --merges --format="%H|||%ai|||%B|||---END---"`)
  } catch {
    return []
  }
  if (!raw) return []

  const entries = []
  const blocks = raw.split('|||---END---\n').filter(b => b.trim())

  for (const block of blocks) {
    const sepIdx = block.indexOf('|||')
    if (sepIdx === -1) continue
    const hash = block.slice(0, sepIdx).trim()
    const rest = block.slice(sepIdx + 3)
    const sep2 = rest.indexOf('|||')
    if (sep2 === -1) continue
    const dateRaw = rest.slice(0, sep2).trim()
    const body    = rest.slice(sep2 + 3)

    const lines      = body.trim().split('\n').filter(Boolean)
    const firstLine  = lines[0] ?? ''
    const prMatch    = firstLine.match(/Merge pull request #(\d+) from (\S+)/)
    if (!prMatch) continue

    const prNumber    = prMatch[1]
    const sourceBranch = prMatch[2]
    const prTitle     = lines[1] ?? sourceBranch.split('/').pop() ?? `PR #${prNumber}`

    entries.push({
      hash,
      date: new Date(dateRaw),
      prNumber,
      prTitle: prTitle.trim().replace(/\|\|\|---END---.*$/, '').trim(),
    })
  }

  return entries
}

/** Returns commit subject lines inside a merge */
function getCommitsInMerge(mergeHash) {
  try {
    const raw = git(`git log ${mergeHash}^1..${mergeHash} --format="%s"`)
    return raw
      .split('\n')
      .map(s => s.trim())
      .filter(s => s && !s.startsWith('Merge pull request') && !s.startsWith('Merge branch'))
  } catch {
    return []
  }
}

// ─── Semver helpers ───────────────────────────────────────────────────────────

function parseSemver(v) {
  const m = String(v).replace(/^v/, '').match(/^(\d+)\.(\d+)\.(\d+)/)
  if (!m) throw new Error(`Invalid semver: ${v}`)
  return { major: +m[1], minor: +m[2], patch: +m[3] }
}

function bumpVersion(current, type) {
  const { major, minor, patch } = parseSemver(current)
  if (type === 'major') return `${major + 1}.0.0`
  if (type === 'minor') return `${major}.${minor + 1}.0`
  return `${major}.${minor}.${patch + 1}` // patch
}

/** Prompt the user to pick a bump type. Returns 'patch'|'minor'|'major'|'skip'. */
function askBumpType(currentVersion) {
  return new Promise(resolve => {
    const preview = {
      patch: bumpVersion(currentVersion, 'patch'),
      minor: bumpVersion(currentVersion, 'minor'),
      major: bumpVersion(currentVersion, 'major'),
    }

    console.log(`\nCurrent version: \x1b[33mv${currentVersion}\x1b[0m`)
    console.log(`  patch  →  v${preview.patch}`)
    console.log(`  minor  →  v${preview.minor}`)
    console.log(`  major  →  v${preview.major}`)
    console.log(`  skip   →  no version bump\n`)

    const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
    rl.question('Bump type? [patch] / minor / major / skip: ', answer => {
      rl.close()
      const choice = answer.trim().toLowerCase()
      if (['patch', 'minor', 'major', 'skip'].includes(choice)) {
        resolve(choice)
      } else {
        // Default to patch on empty or invalid input
        resolve('patch')
      }
    })
  })
}

// ─── Date formatting ──────────────────────────────────────────────────────────

const MONTHS = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December',
]

function formatDate(date) {
  return `${date.getDate()} ${MONTHS[date.getMonth()]}, ${date.getFullYear()}`
}

// ─── MDX section builder ──────────────────────────────────────────────────────

/**
 * Builds one changelog MDX block covering all PRs in this release.
 * Newest PR first, with commits listed under each PR title.
 */
function buildSection(version, merges, releaseDate) {
  const header = `## ${version} — ${formatDate(releaseDate)}`

  const prBlocks = merges.map(({ prTitle, prNumber, commits }) => {
    const bullets = commits.length
      ? commits.map(c => `- ${c}`).join('\n')
      : '- Various improvements and fixes.'
    return `**PR #${prNumber}: ${prTitle}**\n\n${bullets}`
  })

  return `${header}\n\n${prBlocks.join('\n\n')}\n`
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  const existingContent = existsSync(CHANGELOG_PATH)
    ? readFileSync(CHANGELOG_PATH, 'utf-8')
    : '---\ntitle: Changelog\ndescription: Latest updates and announcements.\n---\n'

  let cursor = null
  if (!ignoreAll && existsSync(CURSOR_PATH)) {
    cursor = readFileSync(CURSOR_PATH, 'utf-8').trim() || null
  }

  const mergeCommits = getMergeCommits(cursor)
  const limited      = isFinite(limit) ? mergeCommits.slice(0, limit) : mergeCommits

  if (limited.length === 0) {
    console.log('✓ No new PRs found since last run.')
    console.log('  Tip: use --all to reprocess all PRs, or --branch <name> for another branch.')
    return
  }

  console.log(`Found ${limited.length} new PR merge(s) on \`${branch}\`:\n`)

  // Collect commits for each PR (oldest first for display)
  const enriched = [...limited].reverse().map(merge => ({
    ...merge,
    commits: getCommitsInMerge(merge.hash),
  }))

  for (const { prNumber, prTitle, date, commits } of enriched) {
    console.log(`  PR #${prNumber}: ${prTitle}  (${formatDate(date)})`)
    commits.forEach(c => console.log(`    - ${c}`))
    console.log('')
  }

  // ─── Semver prompt ──────────────────────────────────────────────────────────

  const pkg            = JSON.parse(readFileSync(PKG_PATH, 'utf-8'))
  const currentVersion = pkg.version

  let bumpType
  if (forceMajor)     bumpType = 'major'
  else if (forceMinor) bumpType = 'minor'
  else if (forcePatch) bumpType = 'patch'
  else if (isDryRun)   bumpType = 'patch' // default for dry-run, no prompt
  else                 bumpType = await askBumpType(currentVersion)

  const newVersion = bumpType === 'skip'
    ? currentVersion
    : bumpVersion(currentVersion, bumpType)

  const releaseDate = limited[0].date // newest PR date as release date

  const newBlock = buildSection(`v${newVersion}`, enriched.reverse(), releaseDate) + '\n'

  console.log(`\n─── Preview ────────────────────────────────────────────────────\n`)
  console.log(newBlock)
  console.log(`────────────────────────────────────────────────────────────────`)

  if (isDryRun) {
    console.log('No files written. Remove --dry-run to apply.')
    return
  }

  // ─── Write changelog ────────────────────────────────────────────────────────

  const fmEnd = existingContent.indexOf('\n---\n')
  let updatedContent
  if (fmEnd !== -1) {
    const afterFm = fmEnd + 5
    updatedContent =
      existingContent.slice(0, afterFm) +
      '\n' +
      newBlock +
      existingContent.slice(afterFm)
  } else {
    updatedContent = newBlock + '\n' + existingContent
  }

  writeFileSync(CHANGELOG_PATH, updatedContent, 'utf-8')
  console.log(`✓ Changelog → ${CHANGELOG_PATH.replace(ROOT + '/', '')}`)

  // ─── Write package.json version ─────────────────────────────────────────────

  if (bumpType !== 'skip') {
    pkg.version = newVersion
    writeFileSync(PKG_PATH, JSON.stringify(pkg, null, 2) + '\n', 'utf-8')
    console.log(`✓ Version   → ${currentVersion} → \x1b[32mv${newVersion}\x1b[0m`)
  } else {
    console.log(`  Version   → skipped (still v${currentVersion})`)
  }

  // ─── Update cursor ──────────────────────────────────────────────────────────

  const latestHash = limited[0].hash
  writeFileSync(CURSOR_PATH, latestHash, 'utf-8')
  console.log(`✓ Cursor    → ${latestHash.slice(0, 8)}`)
}

main().catch(err => {
  console.error('Error:', err.message)
  process.exit(1)
})
