import { useState } from 'react'
import { createPortal } from 'react-dom'
import { useLocation } from 'react-router-dom'
import { sendFeedback } from '../lib/api'
import { NIGHT as C, NIGHT_FONT as F } from './theme'

/**
 * A small "Feedback" button that opens a box for comments or reported
 * mistakes. `refId` ties a report to one card or note; `prompt` sets the
 * question shown, and `label` the button's words.
 */
export function FeedbackButton({ refId, kind = 'feedback', label = 'Feedback', prompt, quiet }: { refId?: string; kind?: string; label?: string; prompt?: string; quiet?: boolean }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={quiet ? 'night-btn underline' : 'night-btn min-h-[36px] rounded-full border px-3'}
        style={quiet ? { color: C.muted, fontSize: 13, background: 'none' } : { borderColor: C.line, color: C.body, fontSize: 13 }}
      >
        {label}
      </button>
      {open && <FeedbackBox refId={refId} kind={kind} prompt={prompt} onClose={() => setOpen(false)} />}
    </>
  )
}

function FeedbackBox({ refId, kind, prompt, onClose }: { refId?: string; kind: string; prompt?: string; onClose: () => void }) {
  const { pathname } = useLocation()
  const [text, setText] = useState('')
  const [state, setState] = useState<'writing' | 'sending' | 'sent' | 'failed'>('writing')

  async function send() {
    if (!text.trim()) return
    setState('sending')
    const ok = await sendFeedback(text.trim(), { page: pathname, ref: refId, kind })
    setState(ok ? 'sent' : 'failed')
  }

  return createPortal(
    <div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center" style={{ background: 'rgba(5,6,8,.7)' }} onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Send feedback"
        className="night-enter m-3 flex w-full max-w-[480px] flex-col gap-3 rounded border p-5"
        style={{ background: C.panel, borderColor: C.lineStrong, color: C.ivory, fontFamily: F.ui }}
        onClick={(e) => e.stopPropagation()}
      >
        {state === 'sent' ? (
          <>
            <p className="m-0" style={{ fontFamily: F.display, fontSize: 22 }}>Thank you.</p>
            <p className="m-0" style={{ color: C.body, lineHeight: 1.55 }}>It has been sent. Every report is read, and mistakes are fixed for everyone.</p>
            <button type="button" onClick={onClose} className="btn-gilt night-btn min-h-[44px] rounded" style={{ background: C.gilt, color: C.night, fontWeight: 600 }}>
              Close
            </button>
          </>
        ) : (
          <>
            <label htmlFor="feedback-text" style={{ fontFamily: F.display, fontSize: 20 }}>
              {prompt ?? 'What would make this better?'}
            </label>
            <p className="m-0" style={{ color: C.muted, fontSize: 13.5, lineHeight: 1.5 }}>
              Anonymous: no name or account is sent. {refId ? 'The item you are looking at is attached.' : ''}
            </p>
            <textarea
              id="feedback-text"
              autoFocus
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={5}
              maxLength={2000}
              className="rounded border p-3"
              style={{ background: C.night, borderColor: C.line, color: C.ivory, fontSize: 16, resize: 'vertical' }}
              placeholder="A mistake, something confusing, an idea…"
            />
            {state === 'failed' && <p className="m-0" style={{ color: C.ember, fontSize: 14 }}>It didn’t send. Check your connection and try again.</p>}
            <div className="flex gap-2">
              <button type="button" onClick={onClose} className="night-btn min-h-[44px] flex-1 rounded border" style={{ borderColor: C.line, color: C.body }}>
                Cancel
              </button>
              <button
                type="button"
                onClick={send}
                disabled={!text.trim() || state === 'sending'}
                className="btn-gilt night-btn min-h-[44px] flex-1 rounded"
                style={{ background: C.gilt, color: C.night, fontWeight: 600, opacity: !text.trim() || state === 'sending' ? 0.5 : 1 }}
              >
                {state === 'sending' ? 'Sending…' : 'Send'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>,
    document.body,
  )
}
