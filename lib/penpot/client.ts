import { createHash, randomUUID } from 'node:crypto'
import { isIP } from 'node:net'
import type { PenpotPayload } from './build'

export class PenpotError extends Error {
  constructor(
    message: string,
    public status = 400,
  ) {
    super(message)
  }
}

export interface Connection {
  url: string
  token: string
  /** File name, file id or a workspace URL that contains `file-id=` */
  file: string
}

const ANONYMOUS = '00000000-0000-0000-0000-000000000000'
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
// Newer Penpot serves the RPC under /api/main/methods, older self-hosted versions under /api/rpc/command
const PREFIXES = ['/api/main/methods/', '/api/rpc/command/']

function privateHost(host: string) {
  const h = host.replace(/^\[|\]$/g, '').toLowerCase()
  if (h === 'localhost' || h.endsWith('.localhost') || h.endsWith('.local') || h.endsWith('.internal')) return true
  if (isIP(h) === 4) {
    const [a, b] = h.split('.').map(Number)
    return a === 10 || a === 127 || a === 0 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 100 && b >= 64 && b <= 127)
  }
  if (isIP(h) === 6) return h === '::1' || h.startsWith('fc') || h.startsWith('fd') || h.startsWith('fe80') || h.startsWith('::ffff:')
  return false
}

/** Origin of the Penpot instance. Local and private hosts are only allowed in development. */
export function penpotOrigin(raw: string): string {
  let url: URL
  try {
    url = new URL(raw.trim())
  } catch {
    throw new PenpotError('Penpot URL is not a valid URL.')
  }
  const dev = process.env.NODE_ENV === 'development'
  if (url.protocol !== 'https:' && !(dev && url.protocol === 'http:')) throw new PenpotError('Penpot URL must start with https://.')
  if (!dev && privateHost(url.hostname)) throw new PenpotError('Penpot URL must be a public address.')
  return url.origin
}

/** Stable id for something we write, so a later sync updates it instead of adding a copy */
export function stableId(...parts: string[]): string {
  const h = createHash('sha1').update(`toui:${parts.join(':')}`).digest()
  h[6] = (h[6] & 0x0f) | 0x50
  h[8] = (h[8] & 0x3f) | 0x80
  const x = h.subarray(0, 16).toString('hex')
  return `${x.slice(0, 8)}-${x.slice(8, 12)}-${x.slice(12, 16)}-${x.slice(16, 20)}-${x.slice(20)}`
}

const message = (body: unknown) => {
  if (body && typeof body === 'object') {
    const b = body as Record<string, unknown>
    return String(b.hint ?? b.code ?? b.type ?? '')
  }
  return ''
}

async function rpc<T>(conn: Connection, method: string, params: Record<string, unknown> = {}): Promise<T> {
  const origin = penpotOrigin(conn.url)
  for (const prefix of PREFIXES) {
    let res: Response
    try {
      res = await fetch(`${origin}${prefix}${method}`, {
        method: 'POST',
        headers: { Authorization: `Token ${conn.token.trim()}`, Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
        redirect: 'error',
        signal: AbortSignal.timeout(30_000),
        cache: 'no-store',
      })
    } catch {
      throw new PenpotError(`Could not reach ${origin}.`, 502)
    }
    if (res.status === 404 && prefix !== PREFIXES.at(-1)) continue
    const text = await res.text()
    let body: unknown = null
    try {
      body = text ? JSON.parse(text) : null
    } catch {
      throw new PenpotError(res.ok ? `Penpot sent an unexpected answer for ${method}.` : `Penpot answered ${res.status} for ${method}.`, 502)
    }
    if (res.status === 401 || res.status === 403) throw new PenpotError('Penpot rejected the access token.', 401)
    if (!res.ok) throw new PenpotError(`Penpot: ${method} failed (${res.status}${message(body) ? `, ${message(body)}` : ''}).`, 502)
    return body as T
  }
  throw new PenpotError(`No Penpot API found at ${origin}.`, 502)
}

interface Profile {
  id: string
  fullname?: string
  email?: string
}
interface Team {
  id: string
  name: string
  isDefault?: boolean
}
interface FileHit {
  id: string
  name: string
  projectId?: string
  projectName?: string
}
export interface PenpotFile {
  id: string
  name: string
  team: string
  project?: string
}

async function profileOf(conn: Connection) {
  const profile = await rpc<Profile>(conn, 'get-profile')
  if (!profile?.id || profile.id === ANONYMOUS) throw new PenpotError('Penpot did not accept the access token.', 401)
  return profile
}

function fileIdOf(ref: string): string | null {
  const v = ref.trim()
  if (UUID.test(v)) return v
  const m = v.match(/file-id=([0-9a-f-]{36})/i)
  return m ? m[1] : null
}

async function findFile(conn: Connection): Promise<PenpotFile> {
  const ref = conn.file.trim()
  if (!ref) throw new PenpotError('Enter the name of the Penpot file.')
  const id = fileIdOf(ref)
  if (id) {
    const summary = await rpc<{ name?: string }>(conn, 'get-file-summary', { id })
    return { id, name: summary?.name ?? ref, team: '' }
  }
  const teams = await rpc<Team[]>(conn, 'get-teams')
  const teamName = (t: Team) => (t.isDefault ? 'Drafts' : t.name)
  const found: (FileHit & { team: string })[] = []
  for (const team of teams) {
    const files = await rpc<FileHit[]>(conn, 'search-files', { teamId: team.id, searchTerm: ref })
    for (const f of files ?? []) found.push({ ...f, team: teamName(team) })
  }
  const exact = found.filter((f) => f.name === ref)
  const hits = exact.length ? exact : found.filter((f) => f.name.toLowerCase() === ref.toLowerCase())
  if (!hits.length) throw new PenpotError(`No Penpot file named "${ref}" in your teams. Create it in Penpot first.`, 404)
  if (hits.length > 1)
    throw new PenpotError(
      `${hits.length} files are named "${ref}" (${hits.map((h) => `${h.team}${h.projectName ? ` / ${h.projectName}` : ''}`).join(', ')}). Rename one or paste the file URL instead.`,
      409,
    )
  const [f] = hits
  return { id: f.id, name: f.name, team: f.team, project: f.projectName }
}

export interface CheckResult {
  user: string
  file: PenpotFile
  /** Token sets already in the file, when the instance can tell (Penpot 2.20+) */
  existingSets: string[] | null
}

async function existingSetsOf(conn: Connection, fileId: string): Promise<string[] | null> {
  try {
    const doc = await rpc<Record<string, unknown> | null>(conn, 'get-file-tokens', { fileId })
    return doc ? Object.keys(doc).filter((k) => !k.startsWith('$')) : []
  } catch {
    return null
  }
}

export async function checkConnection(conn: Connection): Promise<CheckResult> {
  const profile = await profileOf(conn)
  const file = await findFile(conn)
  return { user: profile.fullname || profile.email || 'Penpot user', file, existingSets: await existingSetsOf(conn, file.id) }
}

interface FileData {
  id: string
  name: string
  revn: number
  vern?: number
  features?: string[]
}

export interface SyncResult {
  file: PenpotFile
  sets: number
  tokens: number
  themes: number
  revn: number
}

export async function syncTokens(conn: Connection, payload: PenpotPayload): Promise<SyncResult> {
  await profileOf(conn)
  const file = await findFile(conn)
  const data = await rpc<FileData>(conn, 'get-file', { id: file.id })
  const now = new Date().toISOString()

  const setChanges = payload.sets.map((set) => {
    const id = stableId(file.id, 'set', set.name)
    const tokens = Object.fromEntries(
      set.tokens.map((t) => [
        t.name,
        { id: stableId(file.id, 'token', set.name, t.name), name: t.name, type: t.type, value: t.value, description: t.description ?? '', modifiedAt: now },
      ]),
    )
    return { type: 'set-token-set', id, attrs: { id, name: set.name, description: 'Synced from toui.dev', modifiedAt: now, tokens } }
  })
  const themeChanges = payload.themes.map((theme) => {
    const id = stableId(file.id, 'theme', theme.group, theme.name)
    return {
      type: 'set-token-theme',
      id,
      attrs: { id, name: theme.name, group: theme.group, description: theme.description, isSource: false, externalId: id, modifiedAt: now, sets: theme.sets },
    }
  })

  const result = await rpc<{ revn?: number } | unknown[]>(conn, 'update-file', {
    id: file.id,
    sessionId: randomUUID(),
    revn: data.revn,
    vern: data.vern ?? 0,
    ...(data.features ? { features: data.features } : {}),
    changes: [...setChanges, ...themeChanges],
  })
  const revn = !Array.isArray(result) && typeof result?.revn === 'number' ? result.revn : data.revn + 1
  return {
    file,
    sets: payload.sets.length,
    tokens: payload.sets.reduce((n, s) => n + s.tokens.length, 0),
    themes: payload.themes.length,
    revn,
  }
}
