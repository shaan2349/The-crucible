/**
 * Who is signed in, for AI allowances. The app sends the student's Supabase
 * session token; asking Supabase who it belongs to needs only the project's
 * public URL and anon key (SUPABASE_URL, SUPABASE_ANON_KEY). Answers are
 * cached for a few minutes so this adds no delay to most requests.
 */
const URL_ = process.env.SUPABASE_URL?.replace(/\/$/, '')
const ANON = process.env.SUPABASE_ANON_KEY
export const ACCOUNTS_ON = Boolean(URL_ && ANON)

const cache = new Map<string, { id: string | null; until: number }>()

export async function userIdOf(authHeader: string | undefined): Promise<string | null> {
  if (!ACCOUNTS_ON || !authHeader?.startsWith('Bearer ')) return null
  const token = authHeader.slice(7).trim()
  if (!token || token.length > 4096) return null
  const hit = cache.get(token)
  if (hit && hit.until > Date.now()) return hit.id
  let id: string | null = null
  try {
    const res = await fetch(`${URL_}/auth/v1/user`, { headers: { apikey: ANON!, Authorization: `Bearer ${token}` }, signal: AbortSignal.timeout(4000) })
    if (res.ok) {
      const u = (await res.json()) as { id?: string }
      id = typeof u.id === 'string' ? u.id : null
    }
  } catch {
    // Supabase unreachable: fall back to the device allowance for this request
    return null
  }
  if (cache.size > 5000) cache.clear()
  cache.set(token, { id, until: Date.now() + 5 * 60_000 })
  return id
}
