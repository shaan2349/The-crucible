import { createClient, type Session, type SupabaseClient } from '@supabase/supabase-js'
import { mergeSnapshots, sameValues, type Snapshot } from './merge'
import { applySnapshot, localSnapshot, setChangeListener } from './changes'
import { deleteAllData } from './storage'
import { setSession } from './session'

/**
 * Optional accounts. Signing in with an emailed code saves a student's
 * progress to their account and keeps every device they use in step. The
 * app works fully without an account; this module is only loaded when
 * accounts are switched on (VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY).
 *
 * The database needs the table and policies in supabase/schema.sql.
 */
let client: SupabaseClient | null = null
function sb(): SupabaseClient {
  if (!client) {
    client = createClient(import.meta.env.VITE_SUPABASE_URL!, import.meta.env.VITE_SUPABASE_ANON_KEY!, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: 'crucible:auth' },
    })
  }
  return client
}

let started = false
let timer: ReturnType<typeof setTimeout> | null = null

function adopt(s: Session | null) {
  setSession({ email: s?.user.email ?? null, userId: s?.user.id ?? null, token: s?.access_token ?? null })
  setChangeListener(s ? () => schedule() : null)
}

/** Call once when the app opens: restores a saved sign-in and syncs. */
export async function start() {
  if (started) return
  started = true
  const { data } = await sb().auth.getSession()
  adopt(data.session)
  sb().auth.onAuthStateChange((_e, s) => adopt(s))
  if (data.session) await syncNow()
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') void syncNow()
    else if (timer) {
      // leaving the app: save straight away rather than wait
      clearTimeout(timer)
      timer = null
      void syncNow()
    }
  })
}

function schedule() {
  if (timer) clearTimeout(timer)
  timer = setTimeout(() => {
    timer = null
    void syncNow()
  }, 2500)
}

let running: Promise<boolean> | null = null
/** Merge this device with the account, both ways. Resolves true if this device's progress changed. */
export function syncNow(): Promise<boolean> {
  if (!running) running = doSync().finally(() => (running = null))
  return running
}

async function doSync(): Promise<boolean> {
  const { data: auth } = await sb().auth.getSession()
  const uid = auth.session?.user.id
  if (!uid) return false
  setSession({ syncing: true, error: null })
  try {
    const { data, error } = await sb().from('progress').select('data').eq('user_id', uid).maybeSingle()
    if (error) throw error
    const remote = (data?.data as Snapshot | undefined) ?? { values: {}, meta: {} }
    const merged = mergeSnapshots(localSnapshot(), { values: remote.values ?? {}, meta: remote.meta ?? {} })
    const changed = applySnapshot(merged)
    if (!data || !sameValues(merged, remote)) {
      const { error: e2 } = await sb().from('progress').upsert({ user_id: uid, data: merged, updated_at: new Date().toISOString() })
      if (e2) throw e2
    }
    setSession({ syncing: false, syncedAt: Date.now() })
    if (changed) window.dispatchEvent(new Event('crucible:synced'))
    return changed
  } catch (e) {
    setSession({ syncing: false, error: 'Could not reach your account. Your progress is safe on this device and will sync later.' })
    console.warn('[sync]', e)
    return false
  }
}

/** Email a six-digit sign-in code (and a link, for whichever the student prefers). */
export async function sendCode(email: string): Promise<string | null> {
  const { error } = await sb().auth.signInWithOtp({ email, options: { shouldCreateUser: true, emailRedirectTo: import.meta.env.VITE_NATIVE ? 'https://crucible-e53r.onrender.com/app/profile' : `${location.origin}/app/profile` } })
  return error ? friendly(error.message) : null
}

export async function verifyCode(email: string, code: string): Promise<string | null> {
  const { data, error } = await sb().auth.verifyOtp({ email, token: code, type: 'email' })
  if (error) return friendly(error.message)
  adopt(data.session)
  await syncNow()
  return null
}

/** Save, sign out and clear this device, so the next person on a shared computer starts fresh. */
export async function signOut() {
  await syncNow()
  await sb().auth.signOut()
  deleteAllData()
  adopt(null)
}

/** Delete the account and everything saved in it. This device keeps its own copy. */
export async function deleteAccount(): Promise<string | null> {
  const { error } = await sb().rpc('delete_my_account')
  if (error) return friendly(error.message)
  await sb().auth.signOut()
  adopt(null)
  return null
}

function friendly(msg: string): string {
  if (/rate limit|too many/i.test(msg)) return 'Too many codes requested. Wait a few minutes and try again.'
  if (/expired|invalid/i.test(msg)) return 'That code is wrong or has expired. Check the latest email, or send a new code.'
  if (/email/i.test(msg) && /valid/i.test(msg)) return 'That email address doesn’t look right.'
  return 'Something went wrong. Check your connection and try again.'
}
