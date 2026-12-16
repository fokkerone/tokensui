/**
 * POST /api/penpot/check
 *
 * Proxies to the user's Penpot instance (browsers can't call it directly: CORS) to confirm the
 * access token works and the file exists. Nothing is stored.
 */

import { NextResponse } from 'next/server'
import { checkConnection, PenpotError } from '@/lib/penpot/client'
import { readConnection } from '../connection'

export async function POST(request: Request) {
  try {
    const { conn } = await readConnection(request)
    return NextResponse.json(await checkConnection(conn), { headers: { 'Cache-Control': 'no-store' } })
  } catch (err) {
    const status = err instanceof PenpotError ? err.status : 500
    const message = err instanceof PenpotError ? err.message : 'Connection check failed.'
    return NextResponse.json({ error: message }, { status })
  }
}
