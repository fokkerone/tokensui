#!/usr/bin/env node
/**
 * regression-diff.mjs — compare two regression captures.
 *
 * Usage: node scripts/regression-diff.mjs [before] [after] [--allow=prop,prop] [--json]
 * Exit 1 when any computed value differs.
 */
import { existsSync, readdirSync, readFileSync } from 'fs'

const args = process.argv.slice(2)
const [a = 'before', b = 'after'] = args.filter((x) => !x.startsWith('--'))
const allow = new Set((args.find((x) => x.startsWith('--allow='))?.slice(8) ?? '').split(',').filter(Boolean))
const LIMIT = Number(process.env.LIMIT ?? 25)
const json = args.includes('--json')
const dir = (p) => `.regression/data/${p}`

if (!existsSync(dir(a)) || !existsSync(dir(b))) {
  console.error(`missing capture: ${dir(a)} or ${dir(b)}`)
  process.exit(2)
}

const diffs = []
const missing = []
for (const f of readdirSync(dir(a)).filter((f) => f.endsWith('.json'))) {
  const page = f.replace(/\.json$/, '')
  if (!existsSync(`${dir(b)}/${f}`)) {
    missing.push(page)
    continue
  }
  const A = JSON.parse(readFileSync(`${dir(a)}/${f}`, 'utf8'))
  const B = JSON.parse(readFileSync(`${dir(b)}/${f}`, 'utf8'))
  const volatile = new Set([...(A.volatile ?? []), ...(B.volatile ?? [])])
  for (const mode of Object.keys(A).filter((m) => m !== 'volatile')) {
    const ma = A[mode] ?? {}
    const mb = B[mode] ?? {}
    for (const el of new Set([...Object.keys(ma), ...Object.keys(mb)])) {
      if (!ma[el] || !mb[el]) {
        diffs.push({ page, mode, el, prop: '(element)', a: ma[el] ? 'present' : 'absent', b: mb[el] ? 'present' : 'absent' })
        continue
      }
      const flat = (o) => (mode === 'states' ? Object.fromEntries(Object.entries(o).flatMap(([s, v]) => Object.entries(v).map(([k, x]) => [`${s}:${k}`, x]))) : o)
      const fa = flat(ma[el])
      const fb = flat(mb[el])
      for (const prop of Object.keys(fa)) {
        if (allow.has(prop.split(':').pop())) continue
        if (volatile.has(`${el}|${prop.split(':').pop()}`)) continue
        if (fa[prop] !== fb[prop]) diffs.push({ page, mode, el, prop, a: fa[prop], b: fb[prop] })
      }
    }
  }
}

if (json) console.log(JSON.stringify({ diffs, missing }, null, 1))
else {
  const byPage = Object.groupBy(diffs, (d) => d.page)
  for (const [page, list] of Object.entries(byPage)) {
    console.log(`\n${page} (${list.length})`)
    for (const d of list.slice(0, LIMIT)) console.log(`  ${d.mode.padEnd(6)} ${d.el.padEnd(32)} ${d.prop.padEnd(28)} ${d.a}  →  ${d.b}`)
    if (list.length > LIMIT) console.log(`  … ${list.length - LIMIT} more`)
  }
  if (missing.length) console.log(`\nmissing in ${b}: ${missing.join(', ')}`)
  console.log(`\n${diffs.length} difference(s) in ${Object.keys(byPage).length} page(s)`)
}
process.exit(diffs.length || missing.length ? 1 : 0)
