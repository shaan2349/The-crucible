/**
 * Who is signed in, kept tiny and free of the account library so any module
 * (the API client, storage) can read it without loading that library.
 */
export const ACCOUNTS_ENABLED = Boolean(import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY)

export interface SessionState {
  email: string | null
  userId: string | null
  token: string | null
  /** when progress last reached the account, or null if never this visit */
  syncedAt: number | null
  syncing: boolean
  error: string | null
}

let state: SessionState = { email: null, userId: null, token: null, syncedAt: null, syncing: false, error: null }
const listeners = new Set<() => void>()

export function getSession(): SessionState {
  return state
}

export function setSession(patch: Partial<SessionState>) {
  state = { ...state, ...patch }
  listeners.forEach((l) => l())
}

export function onSession(l: () => void): () => void {
  listeners.add(l)
  return () => listeners.delete(l)
}

/** The bearer token for the server, so AI allowances follow the account rather than the device. */
export function authHeader(): Record<string, string> {
  return state.token ? { Authorization: `Bearer ${state.token}` } : {}
}
