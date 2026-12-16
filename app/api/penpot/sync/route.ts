/**
 * POST /api/penpot/sync
 *
 * Writes the token sets and themes built in the studio into a Penpot file. Only sets and themes
 * under "Token UI/" are written; everything else in the file stays as it is.
 */

import { NextResponse } from 'next/server'
import { SET_ROOT, THEME_GROUP, type PenpotPayload } from '@/lib/penpot/build'
import { PenpotError, syncTokens } from '@/lib/penpot/client'
import { readConnection } from '../connection'

export const maxDuration = 60

const TYPES = new Set([
  'color', 'dimensions', 'sizing', 'spacing', 'border-radius', 'stroke-width', 'font-size',
  'letter-spacing', 'number', 'font-weight', 'font-family', 'shadow', 'text-case',
])
const TOKEN_NAME = /^[a-zA-Z0-9_-][a-zA-Z0-9$_-]*(\.[a-zA-Z0-9$_-]+)*$/

function readPayload(raw: unknown): PenpotPayload {
  const p = raw as PenpotPayload
  const bad = (why: string) => new PenpotError(`Invalid token payload: ${why}.`)
  if (!p || !Array.isArray(p.sets) || !Array.isArray(p.themes)) throw bad('sets and themes are required')
  if (p.sets.length > 200 || p.themes.length > 10) throw bad('too many sets or themes')
  for (const s of p.sets) {
    if (typeof s?.name !== 'string' || !s.name.startsWith(`${SET_ROOT}/`)) throw bad(`set names must start with "${SET_ROOT}/"`)
    if (!Array.isArray(s.tokens) || s.tokens.length > 5000) throw bad(`set "${s.name}" has no valid token list`)
    for (const t of s.tokens)
      if (!TOKEN_NAME.test(t?.name ?? '') || !TYPES.has(t?.type) || t.value === undefined) throw bad(`token "${t?.name}" in "${s.name}"`)
  }
  const setNames = new Set(p.sets.map((s) => s.name))
  for (const t of p.themes)
    if (t?.group !== THEME_GROUP || typeof t.name !== 'string' || !Array.isArray(t.sets) || t.sets.some((s) => !setNames.has(s)))
      throw bad(`theme "${t?.name}"`)
  return { sets: p.sets, themes: p.themes, skipped: [] }
}

export async function POST(request: Request) {
  try {
    const { conn, body } = await readConnection(request)
    const result = await syncTokens(conn, readPayload(body.payload))
    return NextResponse.json(result, { headers: { 'Cache-Control': 'no-store' } })
  } catch (err) {
    const status = err instanceof PenpotError ? err.status : 500
    const message = err instanceof PenpotError ? err.message : 'Sync failed.'
    return NextResponse.json({ error: message }, { status })
  }
}
