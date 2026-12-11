// Compares .regression/data/<a> vs <b> (computed vars + per-slot computed styles)
import { readdirSync, readFileSync, existsSync } from 'fs'

const [a = 'current', b = 'preset'] = process.argv.slice(2)
const dir = (p) => `.regression/data/${p}`
const rows = { vars: new Map(), slots: new Map() }
let files = 0

for (const f of readdirSync(dir(a))) {
  if (!existsSync(`${dir(b)}/${f}`)) continue
  files++
  const A = JSON.parse(readFileSync(`${dir(a)}/${f}`, 'utf8'))
  const B = JSON.parse(readFileSync(`${dir(b)}/${f}`, 'utf8'))
  const mode = f.replace('.json', '').split('-').pop()
  for (const k of new Set([...Object.keys(A.vars), ...Object.keys(B.vars)])) {
    if (A.vars[k] !== B.vars[k]) rows.vars.set(`${mode} ${k}`, [A.vars[k] ?? '∅', B.vars[k] ?? '∅'])
  }
  for (const s of new Set([...Object.keys(A.slots), ...Object.keys(B.slots)])) {
    for (const p of Object.keys({ ...A.slots[s], ...B.slots[s] })) {
      const x = A.slots[s]?.[p], y = B.slots[s]?.[p]
      if (x !== y) rows.slots.set(`${mode} ${s} ${p}`, [x ?? '∅', y ?? '∅'])
    }
  }
}
console.log(`\n${files} Seiten verglichen (${a} → ${b})\n`)
console.log(`── Variablen: ${rows.vars.size} Unterschiede`)
for (const [k, [x, y]] of rows.vars) console.log(`  ${k}: ${x}  →  ${y}`)
console.log(`\n── Komponenten (computed): ${rows.slots.size} Unterschiede`)
const by = new Map()
for (const [k, v] of rows.slots) { const s = k.split(' ')[1]; by.set(s, (by.get(s) ?? 0) + 1) }
for (const [s, n] of [...by].sort((p, q) => q[1] - p[1])) console.log(`  ${s}: ${n}`)
if (process.argv.includes('--verbose')) for (const [k, [x, y]] of rows.slots) console.log(`  ${k}: ${x} → ${y}`)
