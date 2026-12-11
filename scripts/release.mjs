#!/usr/bin/env node
/**
 * release.mjs
 *
 * Runs a full release on `main`. Vercel builds and deploys production on every
 * push to `main`, so pushing the release commit is what publishes the release.
 *
 *   1. preflight   clean working tree, on main, in sync with origin, changelog cursor present
 *   2. checks      typecheck + unit tests
 *   3. registry    pnpm predeploy (only with --registry; regenerates public/r)
 *   4. changelog   scripts/generate-changelog.mjs (bumps package.json + writes changelog.mdx)
 *   5. build       npm run build, same command Vercel runs, catches failures before pushing
 *   6. commit+tag  "chore(release): vX.Y.Z" + annotated tag vX.Y.Z
 *   7. push        main + tag → triggers the Vercel production deployment
 *
 * If anything fails before the commit, all files changed by the release
 * (and .changelog-cursor) are restored.
 *
 * Usage:
 *   node scripts/release.mjs                    # interactive bump prompt, push → Vercel
 *   node scripts/release.mjs --minor --registry # non-interactive, include registry rebuild
 *   node scripts/release.mjs --no-push          # commit + tag locally only
 *   node scripts/release.mjs --dry-run          # preflight + changelog preview only
 *
 * Flags:
 *   --patch | --minor | --major   bump type (otherwise prompted)
 *   --registry                    rebuild the shadcn registry (public/r) and include it
 *   --no-push                     don't push (no Vercel deployment)
 *   --dry-run                     no writes, no build
 *   --skip-checks                 skip typecheck + tests
 *   --skip-build                  skip the local build
 *   --branch <name>               release branch (default: main)
 */

import { execSync } from 'child_process'
import { readFileSync, writeFileSync, existsSync, unlinkSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..')

const PKG_PATH       = join(ROOT, 'package.json')
const CHANGELOG_PATH = join(ROOT, 'content/docs/(getting-started)/changelog.mdx')
const CURSOR_PATH    = join(ROOT, '.changelog-cursor')

// ─── CLI args ─────────────────────────────────────────────────────────────────

const args       = process.argv.slice(2)
const isDryRun   = args.includes('--dry-run')
const shouldPush = !args.includes('--no-push')
const withRegistry = args.includes('--registry')
const skipChecks = args.includes('--skip-checks')
const skipBuild  = args.includes('--skip-build')
const branchIdx  = args.indexOf('--branch')
const branch     = branchIdx !== -1 ? args[branchIdx + 1] : 'main'
const bumpFlag   = ['--patch', '--minor', '--major'].find(f => args.includes(f))

// ─── Helpers ──────────────────────────────────────────────────────────────────

const c = {
  red:    s => `\x1b[31m${s}\x1b[0m`,
  green:  s => `\x1b[32m${s}\x1b[0m`,
  yellow: s => `\x1b[33m${s}\x1b[0m`,
  bold:   s => `\x1b[1m${s}\x1b[0m`,
}

const git = cmd => execSync(`git ${cmd}`, { cwd: ROOT, encoding: 'utf-8' }).trim()

const run = cmd => execSync(cmd, { cwd: ROOT, stdio: 'inherit' })

const step = title => console.log(`\n${c.bold('▸ ' + title)}`)

const fail = message => {
  throw new Error(message)
}

// In dry-run, preflight problems are reported but don't stop the preview
const check = message => (isDryRun ? console.log(c.yellow(`! ${message}`)) : fail(message))

const readVersion = () => JSON.parse(readFileSync(PKG_PATH, 'utf-8')).version

const readOptional = path => (existsSync(path) ? readFileSync(path, 'utf-8') : null)

const restoreFile = (path, content) =>
  content === null ? existsSync(path) && unlinkSync(path) : writeFileSync(path, content, 'utf-8')

// ─── Steps ────────────────────────────────────────────────────────────────────

function preflight() {
  step('Preflight')

  const current = git('branch --show-current')
  if (current !== branch) check(`Not on \`${branch}\` (currently on \`${current}\`). Run: git checkout ${branch}`)

  if (git('status --porcelain')) check('Working tree is not clean. Commit or stash your changes first.')

  git(`fetch origin ${branch} --tags`)
  const local  = git('rev-parse HEAD')
  const remote = git(`rev-parse origin/${branch}`)
  if (local !== remote) check(`\`${branch}\` is not in sync with origin/${branch}. Run: git pull`)

  if (!existsSync(CURSOR_PATH)) {
    check(
      '.changelog-cursor is missing, the changelog would include ALL PRs since the start.\n' +
      '  Set it to the last PR that is already in the changelog:\n' +
      '    git log main --merges --format="%h %ad %s" --date=short | grep "pull request"\n' +
      '    git rev-parse <hash> > .changelog-cursor',
    )
  }

  if (!isDryRun) console.log(c.green('✓ ') + `on ${branch}, clean, in sync with origin`)
}

function checks() {
  step('Checks')
  if (skipChecks) return console.log(c.yellow('– skipped (--skip-checks)'))
  run('npm run typecheck')
  run('npm run test')
}

function registry() {
  step('Registry')
  if (!withRegistry) return console.log(c.yellow('– skipped (use --registry to rebuild public/r)'))
  run('pnpm predeploy')
}

function changelog() {
  step('Changelog')
  const flags = [isDryRun && '--dry-run', bumpFlag].filter(Boolean).join(' ')
  run(`node scripts/generate-changelog.mjs ${flags}`)
}

function build() {
  step('Build')
  if (skipBuild) return console.log(c.yellow('– skipped (--skip-build)'))
  run('npm run build')
}

function commitAndTag(version) {
  step('Commit & tag')
  const tag = `v${version}`
  // Tree was clean at preflight, so every change here belongs to the release
  git('add -A')
  git(`commit -m "chore(release): ${tag}"`)
  git(`tag -a ${tag} -m "Release ${tag}"`)
  console.log(c.green('✓ ') + `committed and tagged ${tag}`)
  return tag
}

function push(tag) {
  step('Push')
  if (!shouldPush) {
    console.log(c.yellow('– not pushed (--no-push). To publish on Vercel run:'))
    console.log(`    git push origin ${branch} && git push origin ${tag}`)
    return
  }
  run(`git push origin ${branch}`)
  run(`git push origin ${tag}`)
  console.log(c.green('✓ ') + 'pushed, Vercel production deployment starts now')
}

// ─── Main ─────────────────────────────────────────────────────────────────────

function main() {
  preflight()
  if (!isDryRun) checks()

  const before = {
    changelog: readOptional(CHANGELOG_PATH),
    cursor:    readOptional(CURSOR_PATH),
  }
  const oldVersion = readVersion()

  // Tree was clean at preflight, so resetting only discards changes made by this release
  const rollback = () => {
    if (isDryRun) return
    git('reset --hard HEAD')
    git('clean -fd')
    restoreFile(CURSOR_PATH, before.cursor)
    console.error(c.yellow('↺ Rolled back all release changes'))
  }

  let committed = false

  try {
    if (!isDryRun) registry()
    changelog()
    if (isDryRun) return console.log(c.green('\n✓ Dry run finished, nothing written.'))

    if (readOptional(CHANGELOG_PATH) === before.changelog) {
      rollback()
      return console.log(c.yellow('\nNo new PRs, nothing to release.'))
    }

    const version = readVersion()
    if (version === oldVersion) fail('Version was not bumped (skip chosen). Aborting release.')
    if (git(`tag --list v${version}`)) fail(`Tag v${version} already exists.`)

    build()
    const tag = commitAndTag(version)
    committed = true
    push(tag)

    console.log(c.green(`\n✓ Released ${tag}`) + `  (${oldVersion} → ${version})`)
  } catch (err) {
    if (!committed) rollback()
    throw err
  }
}

try {
  main()
} catch (err) {
  console.error(c.red(`\n✗ Release aborted: ${err.message}`))
  process.exit(1)
}
