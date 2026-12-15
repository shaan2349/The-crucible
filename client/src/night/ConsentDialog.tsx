import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { setConsentAsker } from '../lib/consent'
import { NIGHT as C, NIGHT_FONT as F } from './theme'

/**
 * Asked once, the first time a student uses a feature that sends their
 * writing to the AI (essay marking, drills, debates, conversations).
 */
export function ConsentDialog() {
  const [open, setOpen] = useState(false)
  const answer = useRef<((ok: boolean) => void) | null>(null)
  const allow = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setConsentAsker(
      () =>
        new Promise<boolean>((resolve) => {
          answer.current = resolve
          setOpen(true)
        }),
    )
    return () => setConsentAsker(null)
  }, [])

  useEffect(() => {
    if (!open) return
    allow.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && reply(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  function reply(ok: boolean) {
    setOpen(false)
    answer.current?.(ok)
    answer.current = null
  }

  if (!open) return null
  return createPortal(
    <div className="fixed inset-0 z-[90] flex items-end justify-center p-3 sm:items-center" style={{ background: 'rgba(5,6,9,.72)' }}>
      <div role="dialog" aria-modal="true" aria-labelledby="consent-title" className="night-enter flex max-h-[90svh] w-full max-w-[460px] flex-col gap-3 overflow-y-auto rounded p-5" style={{ background: '#11141A', border: `1px solid ${C.lineStrong}`, color: C.ivory, fontFamily: F.ui, paddingBottom: 'max(20px, env(safe-area-inset-bottom))' }}>
        <span style={{ fontFamily: F.inscr, fontSize: 10.5, fontWeight: 600, letterSpacing: '.24em', color: C.gilt }}>BEFORE YOU START</span>
        <h2 id="consent-title" className="m-0" style={{ fontFamily: F.display, fontWeight: 400, fontSize: 22 }}>
          This part uses AI
        </h2>
        <p className="m-0" style={{ fontSize: 15, lineHeight: 1.55, color: C.body }}>
          To give you feedback, what you type here is sent to <b style={{ color: C.ivory }}>Anthropic</b>, the company that makes the Claude AI. It is used only to write your feedback.
        </p>
        <ul className="m-0 flex list-disc flex-col gap-1.5 pl-5 marker:text-[#8A8F98]" style={{ fontSize: 14.5, lineHeight: 1.5, color: C.body }}>
          <li>Only your answer and the question are sent. Not your name or email.</li>
          <li>Anthropic does not use it to train its AI.</li>
          <li>Don’t type personal details (your name, school, anything private) into your answers.</li>
          <li>AI feedback can be wrong. Check it against your notes and your teacher.</li>
        </ul>
        <p className="m-0" style={{ fontSize: 13.5, color: C.muted }}>
          Notes, flashcards and quizzes never use AI. You can change your mind any time in Settings.{' '}
          <Link to="/privacy" onClick={() => reply(false)} style={{ color: C.gold }}>
            Read the privacy policy
          </Link>
        </p>
        <div className="mt-1 flex flex-col gap-2 sm:flex-row-reverse">
          <button ref={allow} type="button" onClick={() => reply(true)} className="night-btn min-h-[48px] flex-1 rounded px-4" style={{ background: C.gilt, color: '#14110B', fontWeight: 600 }}>
            Allow AI feedback
          </button>
          <button type="button" onClick={() => reply(false)} className="night-btn min-h-[48px] flex-1 rounded border px-4" style={{ borderColor: C.line, color: C.body }}>
            Not now
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}
