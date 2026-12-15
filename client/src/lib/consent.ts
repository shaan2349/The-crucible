/**
 * Permission to send a student's writing to the AI. Asked once per device,
 * the first time a feature needs it, and withdrawn any time in Settings.
 * Notes, flashcards and quizzes never need it.
 */
const KEY = 'crucible:aiConsent'
/** Raise this when what is shared changes, so everyone is asked again. */
const VERSION = 1

type Asker = () => Promise<boolean>
let asker: Asker | null = null
let pending: Promise<boolean> | null = null
const listeners = new Set<() => void>()

export function hasAiConsent(): boolean {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? 'null') as { v?: number } | null
    return v?.v === VERSION
  } catch {
    return false
  }
}

export function setAiConsent(on: boolean) {
  try {
    if (on) localStorage.setItem(KEY, JSON.stringify({ v: VERSION, at: Date.now() }))
    else localStorage.removeItem(KEY)
  } catch {
    // storage blocked: the question is simply asked again next time
  }
  listeners.forEach((f) => f())
}

export function onAiConsent(f: () => void) {
  listeners.add(f)
  return () => void listeners.delete(f)
}

/** The dialog registers itself here when the app opens. */
export function setConsentAsker(f: Asker | null) {
  asker = f
}

export const NO_CONSENT = 'AI feedback is off, so nothing was sent. You can turn it on when you next try, or in Settings.'

/** Resolves once the student has agreed; rejects (without retrying) if they say no. */
export async function ensureAiConsent(): Promise<void> {
  if (hasAiConsent()) return
  if (!asker) throw Object.assign(new Error(NO_CONSENT), { final: true, status: 403 })
  pending ??= asker().finally(() => (pending = null))
  const ok = await pending
  if (ok) setAiConsent(true)
  else throw Object.assign(new Error(NO_CONSENT), { final: true, status: 403, consent: true })
}
