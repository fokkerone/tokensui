import { PenpotError, type Connection } from '@/lib/penpot/client'

const MAX_BODY = 4_000_000

/** Reads `{ url, token, file, ...rest }` from a JSON request body */
export async function readConnection(request: Request): Promise<{ conn: Connection; body: Record<string, unknown> }> {
  const text = await request.text()
  if (text.length > MAX_BODY) throw new PenpotError('Request is too large.', 413)
  let body: Record<string, unknown>
  try {
    body = JSON.parse(text)
  } catch {
    throw new PenpotError('Request body must be JSON.')
  }
  const str = (k: string) => (typeof body?.[k] === 'string' ? (body[k] as string) : '')
  const conn = { url: str('url'), token: str('token'), file: str('file') }
  if (!conn.url) throw new PenpotError('Enter the Penpot URL.')
  if (!conn.token.trim()) throw new PenpotError('Enter a Penpot access token.')
  if (!conn.file.trim()) throw new PenpotError('Enter the name of the Penpot file.')
  return { conn, body }
}
