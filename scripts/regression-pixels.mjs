// Pixel diff of .regression/shots/<a> vs <b>; writes diff images to .regression/diff/<b>/
import sharp from 'sharp'
import { readdirSync, mkdirSync, existsSync } from 'fs'

const [a = 'current', b = 'preset'] = process.argv.slice(2)
const tol = 6 // per-channel tolerance (0-255)
mkdirSync(`.regression/diff/${b}`, { recursive: true })
const rows = []

for (const f of readdirSync(`.regression/shots/${a}`)) {
  if (!existsSync(`.regression/shots/${b}/${f}`)) { rows.push({ f, pct: -1, note: 'fehlt' }); continue }
  const A = await sharp(`.regression/shots/${a}/${f}`).raw().ensureAlpha().toBuffer({ resolveWithObject: true })
  const B = await sharp(`.regression/shots/${b}/${f}`).raw().ensureAlpha().toBuffer({ resolveWithObject: true })
  if (A.info.width !== B.info.width || A.info.height !== B.info.height) {
    rows.push({ f, note: `Größe ${A.info.width}x${A.info.height} → ${B.info.width}x${B.info.height}`, pct: 100 })
    continue
  }
  const { width, height } = A.info
  const out = Buffer.alloc(width * height * 4)
  let diff = 0
  for (let i = 0; i < A.data.length; i += 4) {
    const d = Math.max(Math.abs(A.data[i] - B.data[i]), Math.abs(A.data[i + 1] - B.data[i + 1]), Math.abs(A.data[i + 2] - B.data[i + 2]))
    if (d > tol) { diff++; out[i] = 255; out[i + 1] = 0; out[i + 2] = 60; out[i + 3] = 255 }
    else { out[i] = B.data[i]; out[i + 1] = B.data[i + 1]; out[i + 2] = B.data[i + 2]; out[i + 3] = 70 }
  }
  const pct = (diff / (width * height)) * 100
  if (pct > 0) await sharp(out, { raw: { width, height, channels: 4 } }).png().toFile(`.regression/diff/${b}/${f}`)
  rows.push({ f, pct, note: '' })
}
rows.sort((x, y) => y.pct - x.pct)
for (const r of rows) console.log(`${r.pct.toFixed(2).padStart(7)} %  ${r.f} ${r.note}`)
