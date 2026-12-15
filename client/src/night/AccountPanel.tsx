import { useState, useSyncExternalStore } from 'react'
import { Link } from 'react-router-dom'
import { NIGHT as C } from './theme'
import { Panel } from './NightPage'
import { ACCOUNTS_ENABLED, getSession, onSession } from '../lib/session'

const account = () => import('../lib/account')

const input = 'w-full rounded border px-3 outline-none'
const inputStyle = { borderColor: C.lineStrong, background: 'rgba(11,13,17,.6)', color: C.ivory, minHeight: 46, fontSize: 16 }
const primary = 'night-btn min-h-[46px] rounded px-4'
const primaryStyle = { background: C.gilt, color: '#14110B', fontWeight: 600 }
const quiet = 'night-btn min-h-[42px] rounded border px-3'
const quietStyle = { borderColor: C.line, color: C.body, fontSize: 14 }

function ago(t: number | null): string {
  if (!t) return ''
  const s = Math.round((Date.now() - t) / 1000)
  return s < 60 ? 'just now' : s < 3600 ? `${Math.round(s / 60)} min ago` : 'earlier today'
}

/** Optional sign-in, so progress is saved to an account and follows the student between devices. */
export function AccountPanel() {
  const s = useSyncExternalStore(onSession, getSession)
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [step, setStep] = useState<'email' | 'code'>('email')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<string | null>(null)
  const [confirm, setConfirm] = useState<'signout' | 'delete' | null>(null)

  if (!ACCOUNTS_ENABLED) {
    return (
      <Panel label="ACCOUNT">
        <p className="m-0" style={{ color: C.body, fontSize: 15 }}>
          Accounts are coming soon. For now, your progress is saved on this device.
        </p>
      </Panel>
    )
  }

  async function run(f: () => Promise<string | null | void>) {
    setBusy(true)
    setMsg(null)
    const err = await f()
    setBusy(false)
    if (err) setMsg(err)
  }

  if (s.email) {
    return (
      <Panel label="ACCOUNT">
        <p className="m-0" style={{ color: C.body, fontSize: 15 }}>
          Signed in as <b style={{ color: C.ivory }}>{s.email}</b>
        </p>
        <p className="m-0" role="status" style={{ fontSize: 13.5, color: s.error ? '#E0A07A' : C.muted }}>
          {s.syncing ? 'Saving to your account…' : s.error ? s.error : s.syncedAt ? `Progress saved to your account ${ago(s.syncedAt)}.` : 'Your progress is saved to your account.'}
        </p>
        {confirm === null && (
          <div className="flex flex-wrap gap-2">
            <button type="button" className={quiet} style={quietStyle} disabled={s.syncing} onClick={() => void account().then((m) => m.syncNow())}>
              Sync now
            </button>
            <button type="button" className={quiet} style={quietStyle} onClick={() => setConfirm('signout')}>
              Sign out
            </button>
            <button type="button" className={quiet} style={{ ...quietStyle, color: '#E0A07A' }} onClick={() => setConfirm('delete')}>
              Delete account
            </button>
          </div>
        )}
        {confirm === 'signout' && (
          <div className="flex flex-col gap-2">
            <p className="m-0" style={{ fontSize: 14, color: C.body }}>
              Signing out clears your progress from this device, so the next person here starts fresh. It stays saved in your account.
            </p>
            <div className="flex gap-2">
              <button type="button" className={primary} style={primaryStyle} disabled={busy} onClick={() => void run(async () => { await (await account()).signOut(); location.assign('/app') })}>
                Sign out
              </button>
              <button type="button" className={quiet} style={quietStyle} onClick={() => setConfirm(null)}>Cancel</button>
            </div>
          </div>
        )}
        {confirm === 'delete' && (
          <div className="flex flex-col gap-2">
            <p className="m-0" style={{ fontSize: 14, color: C.body }}>
              This permanently deletes your account and the progress saved in it. Your progress on this device is kept. This can’t be undone.
            </p>
            <div className="flex gap-2">
              <button type="button" className={primary} style={{ ...primaryStyle, background: '#C2643D', color: C.ivory }} disabled={busy} onClick={() => void run(async () => { const e = await (await account()).deleteAccount(); if (!e) { setConfirm(null); setStep('email'); setCode('') } return e })}>
                Delete my account
              </button>
              <button type="button" className={quiet} style={quietStyle} onClick={() => setConfirm(null)}>Cancel</button>
            </div>
          </div>
        )}
        {msg && <p className="m-0" role="alert" style={{ color: '#E0A07A', fontSize: 14 }}>{msg}</p>}
      </Panel>
    )
  }

  return (
    <Panel label="SAVE YOUR PROGRESS">
      <p className="m-0" style={{ color: C.body, fontSize: 15 }}>
        Sign in to keep your progress safe and pick it up on any device. There’s no password: we email you a code. You don’t need an account to use the app.{' '}
        <Link to="/privacy" style={{ color: C.gold }}>Privacy</Link>
      </p>
      {step === 'email' ? (
        <form
          className="flex flex-col gap-2"
          onSubmit={(e) => {
            e.preventDefault()
            const em = email.trim()
            if (!/^\S+@\S+\.\S+$/.test(em)) return setMsg('That email address doesn’t look right.')
            void run(async () => {
              const err = await (await account()).sendCode(em)
              if (!err) setStep('code')
              return err
            })
          }}
        >
          <label className="flex flex-col gap-1">
            <span style={{ fontSize: 13, color: C.muted }}>Email</span>
            <input className={input} style={inputStyle} type="email" autoComplete="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
          </label>
          <button type="submit" className={primary} style={primaryStyle} disabled={busy}>
            {busy ? 'Sending…' : 'Email me a code'}
          </button>
        </form>
      ) : (
        <form
          className="flex flex-col gap-2"
          onSubmit={(e) => {
            e.preventDefault()
            const c = code.replace(/\D/g, '')
            if (c.length < 6) return setMsg('Enter the code from the email.')
            void run(async () => {
              const err = await (await account()).verifyCode(email.trim(), c)
              if (!err) { setStep('email'); setCode('') }
              return err
            })
          }}
        >
          <p className="m-0" style={{ fontSize: 14, color: C.body }}>
            We sent a code to <b style={{ color: C.ivory }}>{email.trim()}</b>. It may take a minute, and check your junk folder. You can also tap the link in the email.
          </p>
          <label className="flex flex-col gap-1">
            <span style={{ fontSize: 13, color: C.muted }}>Code</span>
            <input className={input} style={{ ...inputStyle, letterSpacing: '.3em' }} inputMode="numeric" autoComplete="one-time-code" maxLength={10} value={code} onChange={(e) => setCode(e.target.value)} />
          </label>
          <button type="submit" className={primary} style={primaryStyle} disabled={busy}>
            {busy ? 'Signing in…' : 'Sign in'}
          </button>
          <button type="button" className={quiet} style={quietStyle} onClick={() => { setStep('email'); setCode(''); setMsg(null) }}>
            Use a different email
          </button>
        </form>
      )}
      {msg && <p className="m-0" role="alert" style={{ color: '#E0A07A', fontSize: 14 }}>{msg}</p>}
    </Panel>
  )
}
