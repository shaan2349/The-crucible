import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { NightPage, Panel } from '../night/NightPage'
import { NIGHT as C, NIGHT_FONT as F } from '../night/theme'

/** Set VITE_CONTACT_EMAIL when building to show a contact address (needed for the app stores). */
const CONTACT = import.meta.env.VITE_CONTACT_EMAIL
const UPDATED = '15 December 2026'

const P = ({ children }: { children: ReactNode }) => (
  <p className="m-0" style={{ fontFamily: F.read, fontSize: 16, lineHeight: 1.6, color: C.body }}>{children}</p>
)
const L = ({ items }: { items: ReactNode[] }) => (
  <ul className="m-0 flex list-disc flex-col gap-1.5 pl-5 marker:text-[#8A8F98]" style={{ fontFamily: F.read, fontSize: 16, lineHeight: 1.55, color: C.body }}>
    {items.map((x, i) => <li key={i}>{x}</li>)}
  </ul>
)
const A = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noreferrer" style={{ color: C.gold }}>{children}</a>
)

export function Privacy() {
  return (
    <NightPage title="Privacy" eyebrow={`UPDATED ${UPDATED.toUpperCase()}`} back="/app/settings" backLabel="Back to settings" tabs={false}>
      <Panel label="IN SHORT">
        <L
          items={[
            'You don’t need an account. Without one, your progress stays on your device.',
            'We don’t show adverts, sell data, or track you across other apps and websites.',
            'AI features send what you type to Anthropic (the maker of Claude) to write your feedback, and only after you say yes.',
            'You can download or delete everything, at any time.',
          ]}
        />
      </Panel>

      <Panel label="WHO WE ARE">
        <P>
          The Crucible is a free, independent revision app for OCR A Level Religious Studies (H573). It is not made, checked or endorsed by OCR. We decide how the data described here is used, so we are its “controller” under UK data protection law.
        </P>
        <P>
          Questions or requests: {CONTACT ? <>email <a href={`mailto:${CONTACT}`} style={{ color: C.gold }}>{CONTACT}</a>, or </> : null}use <b style={{ color: C.ivory }}>Send feedback</b> on the <Link to="/app/profile" style={{ color: C.gold }}>Progress</Link> page.
        </P>
      </Panel>

      <Panel label="ON YOUR DEVICE">
        <P>
          Your flashcard progress, notes read, quiz scores, essays, drafts and settings are saved in your browser’s storage on this device. They are not sent anywhere unless you sign in or use an AI feature (below). Clearing your browser data, or <b style={{ color: C.ivory }}>Delete all data</b> in Settings, removes them.
        </P>
      </Panel>

      <Panel label="IF YOU SIGN IN">
        <P>
          Signing in is optional. If you do, we keep your <b style={{ color: C.ivory }}>email address</b> (to send your sign-in code) and a copy of your <b style={{ color: C.ivory }}>progress</b>, so it can follow you to other devices. This is stored by Supabase, our database provider. Only you can read your progress; we use your email only to sign you in.
        </P>
        <P>
          We keep this until you delete your account. <b style={{ color: C.ivory }}>Delete account</b> on the Progress page removes your email and saved progress straight away. We rely on providing the service you asked for (“contract”) as our lawful basis.
        </P>
      </Panel>

      <Panel label="AI FEEDBACK">
        <P>
          Essay marking, the practice drills, Defend a view, Talk it through and the thinkers’ conversations use Claude, an AI made by Anthropic. The first time you use one, we ask your permission. If you agree:
        </P>
        <L
          items={[
            'What you type, and the question or topic, goes to our server and then to Anthropic to write a reply.',
            'Your name and email are not sent. Please don’t type personal details into your answers.',
            'Anthropic does not use it to train its AI and keeps it only for a limited time, under its own policies.',
            'We don’t store your answers on our server. Your essays and feedback are saved on your device (and in your account, if you sign in).',
          ]}
        />
        <P>
          Our lawful basis is your consent. You can withdraw it any time in <Link to="/app/settings" style={{ color: C.gold }}>Settings</Link>; the AI features then stop working until you agree again. AI feedback can be wrong, so check it against your notes and your teacher.
        </P>
      </Panel>

      <Panel label="WHAT OUR SERVER KEEPS">
        <L
          items={[
            'A random code for your device (not linked to your name) and, if you sign in, your account number, to count each day’s AI uses. These counts are kept in memory and reset daily.',
            'Your internet (IP) address, briefly, to stop misuse. Our host also keeps standard server logs for a short time.',
            'Anything you send with Send feedback or Report a mistake, along with your device code, so we can fix problems.',
          ]}
        />
      </Panel>

      <Panel label="WHO ELSE IS INVOLVED">
        <L
          items={[
            <>Render runs our website and server (<A href="https://render.com/privacy">privacy</A>).</>,
            <>Anthropic provides the AI (<A href="https://www.anthropic.com/legal/privacy">privacy</A>).</>,
            <>Supabase stores accounts, if you sign in (<A href="https://supabase.com/privacy">privacy</A>).</>,
          ]}
        />
        <P>Some of these companies process data outside the UK, under the legal safeguards UK law requires for such transfers. We never sell your data or share it with advertisers.</P>
      </Panel>

      <Panel label="YOUR RIGHTS">
        <P>
          You can ask to see, correct, download or delete your data, and you can object to how it is used. Most of this you can do yourself: <b style={{ color: C.ivory }}>Export all data</b> and <b style={{ color: C.ivory }}>Delete all data</b> in Settings, and <b style={{ color: C.ivory }}>Delete account</b> on the Progress page. If you are unhappy with how we have handled your data, you can complain to the Information Commissioner’s Office (<A href="https://ico.org.uk/make-a-complaint/">ico.org.uk</A>).
        </P>
      </Panel>

      <Panel label="YOUNGER USERS">
        <P>
          The Crucible is made for sixth-form students. Privacy settings are high by default: no adverts, no profiling, no location, and nothing shared publicly. If you are under 13, please ask a parent or carer before signing in or using the AI features.
        </P>
      </Panel>

      <Panel label="CHANGES">
        <P>If we change what is shared with the AI, we will ask for your permission again. The date at the top shows when this page last changed.</P>
      </Panel>
    </NightPage>
  )
}
