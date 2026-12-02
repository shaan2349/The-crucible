import { useMemo, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { NIGHT as C, NIGHT_FONT as F } from '../night/theme'
import { NightSky } from '../night/NightSky'
import { User } from '../night/icons'
import { FeedbackButton } from '../night/Feedback'
import { TopicPicker } from '../night/TopicPicker'
import { PAPERS, TOPICS, type Topic } from '../data/syllabus'
import { EXAM_QUESTIONS, questionsFor } from '../data/examQuestions'
import { NOTES } from '../data/notes'
import { dueCards, minutesFor, newCards, NEW_PER_SESSION, paperStats, studyTopicIds, topicStats } from '../lib/review'
import { paragraphTaskFor } from '../data/drills'
import { levelForTotal } from '../lib/storage'
import { cardStreak, loadAllDrafts, loadAttempts, loadCardStates, loadCoachLog, loadNotesRead, loadYear, saveStudyTopics, saveYear } from '../lib/storage'

/**
 * Today: the home screen. What to do in this session, built from what the
 * student needs most, with the rest of the app one tap away.
 */
export function Today() {
  const [year, setYear] = useState(loadYear)
  return createPortal(
    <div className="fixed inset-0 z-[60] flex flex-col" style={{ background: C.night, color: C.ivory, fontFamily: F.ui }}>
      <NightSky />
      <header className="relative z-[1] flex items-center justify-between gap-3 px-5 py-3" style={{ paddingTop: 'max(12px, env(safe-area-inset-top))' }}>
        <div className="flex flex-col">
          <span style={{ fontFamily: F.display, fontSize: 22 }}>The Crucible</span>
          <span style={{ fontFamily: F.inscr, fontSize: 9.5, fontWeight: 600, letterSpacing: '.26em', color: C.gilt }}>OCR A LEVEL RELIGIOUS STUDIES</span>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/app/hill" className="night-btn flex min-h-[40px] items-center whitespace-nowrap rounded-full border px-3 no-underline" style={{ borderColor: C.lineStrong, color: C.ivory, fontSize: 13.5 }}>
            The hill
          </Link>
          <Link to="/app/profile" aria-label="Profile and settings" className="night-btn flex h-10 w-10 items-center justify-center rounded-full border" style={{ borderColor: C.lineStrong, color: C.ivory }}>
            <User className="h-4 w-4" />
          </Link>
        </div>
      </header>
      <main className="relative z-[1] min-h-0 flex-1 overflow-y-auto">
        <div className="night-enter mx-auto flex w-full max-w-[600px] flex-col gap-4 px-4 pb-14 pt-2">
          {year ? <Plan year={year} onChangeYear={() => setYear(null)} /> : <Welcome onDone={(y) => setYear(y)} />}
        </div>
      </main>
    </div>,
    document.body,
  )
}

/* -------------------------------- first visit -------------------------------- */

export function Welcome({ onDone }: { onDone: (y: 12 | 13) => void }) {
  const [year, setYear] = useState<12 | 13 | null>(null)
  const [chosen, setChosen] = useState<string[]>([])

  if (!year)
    return (
      <div className="flex flex-col gap-5 pt-6">
        <h1 className="m-0" style={{ fontFamily: F.display, fontWeight: 400, fontSize: 'clamp(30px, 8vw, 40px)', lineHeight: 1.1 }}>
          Your coach for OCR Religious Studies.
        </h1>
        <p className="m-0" style={{ fontFamily: F.read, fontSize: 17, lineHeight: 1.6, color: C.body }}>
          A few minutes a day: flashcards that come back just before you’d forget them, essay practice marked to OCR’s levels, and thinkers who argue back. Everything stays on this device.
        </p>
        <p className="m-0" style={{ fontFamily: F.display, fontSize: 21 }}>Which year are you in?</p>
        <div className="flex gap-3">
          {([12, 13] as const).map((y) => (
            <button
              key={y}
              type="button"
              onClick={() => {
                setYear(y)
                setChosen(y === 13 ? TOPICS.filter((t) => t.year === 12).map((t) => t.id) : [])
              }}
              className="btn-gilt night-btn min-h-[60px] flex-1 rounded"
              style={{ background: C.gilt, color: C.night, fontWeight: 600, fontSize: 18 }}
            >
              Year {y}
            </button>
          ))}
        </div>
      </div>
    )

  return (
    <div className="flex flex-col gap-4 pt-4">
      <h1 className="m-0" style={{ fontFamily: F.display, fontWeight: 400, fontSize: 28 }}>
        Which topics have you covered so far?
      </h1>
      <p className="m-0" style={{ fontFamily: F.read, fontSize: 16, lineHeight: 1.6, color: C.body }}>
        Your flashcards and daily plan come from these. You can change them any time.
      </p>
      <TopicPicker year={year} chosen={chosen} onChange={setChosen} />
      <button
        type="button"
        disabled={!chosen.length}
        onClick={() => {
          saveYear(year)
          saveStudyTopics(chosen)
          onDone(year)
        }}
        className="btn-gilt night-btn sticky bottom-3 min-h-[52px] rounded"
        style={{ background: C.gilt, color: C.night, fontWeight: 600, opacity: chosen.length ? 1 : 0.5 }}
      >
        {chosen.length ? 'Start' : 'Choose at least one topic'}
      </button>
      <button type="button" onClick={() => setYear(null)} className="night-btn self-center underline" style={{ color: C.muted, background: 'none' }}>
        Back
      </button>
    </div>
  )
}

/* --------------------------------- the plan --------------------------------- */

interface Focus {
  topic: Topic
  why: string
  action: { label: string; to: string; note: string }
}

/** The topic most in need of work, and the single best next thing to do on it. */
export function chooseFocus(topics: string[]): Focus | null {
  const states = loadCardStates()
  const read = loadNotesRead()
  const attempts = loadAttempts()
  const candidates = TOPICS.filter((t) => topics.includes(t.id) && NOTES[t.id])
  if (!candidates.length) return null
  const ratio = (t: Topic) => {
    const s = topicStats(t.id, states)
    return s.total ? s.known / s.total : 1
  }
  // the weakest topic by cards known; ties go to the earlier topic on the course
  const topic = [...candidates].sort((a, b) => ratio(a) - ratio(b))[0]
  const s = topicStats(topic.id, states)
  const qs = questionsFor(topic.id)
  const essays = attempts.filter((a) => qs.some((q) => q.id === a.questionId))
  if (!read.includes(topic.id))
    return { topic, why: 'You haven’t read the revision notes yet.', action: { label: 'Read the notes', to: `/app/course/${topic.id}`, note: 'About 10 minutes' } }
  if (s.known < Math.ceil(s.total * 0.7))
    return { topic, why: `${s.known} of ${s.total} cards known.`, action: { label: 'Practise its flashcards', to: `/app/cards/${topic.id}`, note: `About ${minutesFor(Math.min(20, s.total - s.known))} minutes` } }
  const para = paragraphTaskFor(topic.id)
  const coached = loadCoachLog().some((e) => e.drill === 'paragraph' && e.topic === topic.id)
  if (para && !coached)
    return { topic, why: 'You know the content. Now use it in an argument.', action: { label: 'Write a coached paragraph', to: `/app/coach/paragraph/${para.id}`, note: 'About 15 minutes, with a rewrite' } }
  if (!essays.length && qs[0])
    return { topic, why: 'Your paragraphs are under way. Now shape a whole argument.', action: { label: 'Plan a 40-mark answer', to: `/app/academy/${qs[0].id}?mode=plan`, note: 'About 10 minutes, marked to OCR’s levels' } }
  const best = Math.max(0, ...essays.map((a) => a.marking.total))
  const q = qs.find((x) => !essays.some((a) => a.questionId === x.id)) ?? qs[0]
  return { topic, why: best ? `Your best essay so far: ${best}/40.` : 'Keep the knowledge fresh and push the argument.', action: { label: 'Write a timed essay', to: `/app/academy/${q.id}`, note: '40 minutes, the exam’s timing' } }
}

function Plan({ year, onChangeYear }: { year: 12 | 13; onChangeYear: () => void }) {
  const topics = useMemo(studyTopicIds, [])
  const states = useMemo(loadCardStates, [])
  const due = dueCards(topics, states).length
  const fresh = Math.min(NEW_PER_SESSION, newCards(topics, states).length)
  const session = due + fresh
  const streak = cardStreak()
  const focus = useMemo(() => chooseFocus(topics), [topics])
  const drafts = loadAllDrafts()
    .map((d) => ({ ...d, q: EXAM_QUESTIONS.find((q) => q.id === d.questionId) }))
    .filter((d) => d.q)
    .slice(-3)
  const attempts = loadAttempts()
  const date = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })

  return (
    <>
      <div className="flex items-end justify-between gap-3 pt-2">
        <div className="flex flex-col">
          <span style={{ color: C.muted, fontSize: 14 }}>{date}</span>
          <h1 className="m-0" style={{ fontFamily: F.display, fontWeight: 400, fontSize: 36, lineHeight: 1.1 }}>Today</h1>
        </div>
        {streak > 0 && (
          <span className="rounded-full border px-3 py-1" style={{ borderColor: C.lineStrong, color: C.gold, fontSize: 13.5 }}>
            {streak} day{streak === 1 ? '' : 's'} in a row
          </span>
        )}
      </div>

      <Block label="1 · Flashcards">
        {session ? (
          <>
            <p className="m-0" style={{ fontFamily: F.display, fontSize: 24, lineHeight: 1.2 }}>
              {due ? `${due} card${due === 1 ? '' : 's'} due` : 'Nothing due'}
              {fresh ? `${due ? ', ' : ': '}${fresh} new to learn` : ''}
            </p>
            <p className="m-0" style={{ color: C.muted, fontSize: 14.5 }}>About {minutesFor(session)} minutes. Missed cards come back sooner, known ones later.</p>
            <Go to="/app/cards">Start the cards</Go>
          </>
        ) : (
          <p className="m-0" style={{ color: C.body }}>All caught up. Your next cards are due tomorrow.</p>
        )}
      </Block>

      {focus && (
        <Block label="2 · Your focus topic">
          <p className="m-0" style={{ fontFamily: F.display, fontSize: 24, lineHeight: 1.2 }}>{focus.topic.title}</p>
          <p className="m-0" style={{ color: C.body, fontSize: 15 }}>{focus.why}</p>
          <Go to={focus.action.to} note={focus.action.note}>
            {focus.action.label}
          </Go>
          <Link to={`/app/course/${focus.topic.id}`} className="self-start" style={{ color: C.muted, fontSize: 14 }}>
            Everything on this topic →
          </Link>
        </Block>
      )}

      {drafts.length > 0 && (
        <Block label="Unfinished">
          {drafts.map((d) => (
            <Link key={`${d.questionId}|${d.mode}`} to={`/app/academy/${d.questionId}`} className="night-btn flex flex-col gap-1 rounded border p-3 no-underline" style={{ borderColor: C.line, color: C.ivory }}>
              <span style={{ fontSize: 12.5, color: C.gilt }}>{d.mode === 'plan' ? 'PLAN' : 'ESSAY'} · {d.text.trim().split(/\s+/).length} words so far</span>
              <span style={{ fontFamily: F.read, fontSize: 15, lineHeight: 1.45 }}>{d.q!.text}</span>
            </Link>
          ))}
        </Block>
      )}

      <Block label="Your progress">
        {PAPERS.map((p) => {
          const s = paperStats(p.id, topics, states)
          if (!s.total) return null
          const qids = new Set(EXAM_QUESTIONS.filter((q) => TOPICS.find((t) => t.id === q.topic)?.paper === p.id).map((q) => q.id))
          const essays = attempts.filter((a) => a.mode === 'essay' && qids.has(a.questionId))
          const best = essays.reduce((m, a) => Math.max(m, a.marking.total), 0)
          // readiness: the average of the last three marked essays on this paper
          const recent = essays.slice(-3)
          const level = recent.length ? levelForTotal(Math.round(recent.reduce((n, a) => n + a.marking.total, 0) / recent.length)) : 0
          return (
            <div key={p.id} className="flex flex-col gap-1.5">
              <div className="flex items-baseline justify-between gap-3">
                <span style={{ fontSize: 15 }}>{p.title}</span>
                <span style={{ color: C.muted, fontSize: 13 }}>
                  {s.known}/{s.total} cards{best ? ` · best essay ${best}/40` : ''}{level ? ` · working at Level ${level}` : ''}
                </span>
              </div>
              <div className="flex h-1.5 overflow-hidden rounded-full" style={{ background: 'rgba(194,161,94,.14)' }}>
                <div style={{ width: `${(s.known / s.total) * 100}%`, background: C.gilt }} />
                <div style={{ width: `${(s.learning / s.total) * 100}%`, background: 'rgba(194,161,94,.4)' }} />
              </div>
            </div>
          )
        })}
        <p className="m-0" style={{ color: C.muted, fontSize: 13 }}>Solid: known. Faint: still learning.</p>
        <Link to="/app/cards" className="self-start" style={{ color: C.muted, fontSize: 14 }}>
          Change your topics
        </Link>
      </Block>

      <div className="grid grid-cols-2 gap-2">
        <Tile to="/app/course" title="Your course" sub="Every topic, notes and questions" />
        <Tile to="/app/coach" title="The essay coach" sub="Drills, rewrites, full essays" />
        <Tile to="/app/mock" title="Mock exam" sub="A full paper, timed and marked" />
        <Tile to="/app/defend" title="Defend your judgement" sub="Answer objections in writing" />
        <Tile to="/app/symposium" title="The Symposium" sub="Talk an idea through" />
        <Tile to="/app/hall" title="The Hall" sub="Every thinker on the course" />
        <Tile to="/app/hill" title="The hill" sub="Walk the night world" />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2" style={{ color: C.muted, fontSize: 13 }}>
        <FeedbackButton />
        <span>
          Year {year} ·{' '}
          <button type="button" onClick={onChangeYear} className="underline" style={{ color: C.muted, background: 'none' }}>
            change
          </button>
        </span>
        <Link to="/app/review" style={{ color: C.muted }}>
          For teachers
        </Link>
      </div>
    </>
  )
}

function Block({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="panel-stone flex flex-col gap-2.5 rounded border p-4" style={{ background: 'rgba(17,20,26,.86)', borderColor: C.line }}>
      <h2 className="m-0" style={{ fontFamily: F.inscr, fontSize: 10.5, fontWeight: 600, letterSpacing: '.24em', color: C.gilt }}>
        {label.toUpperCase()}
      </h2>
      {children}
    </section>
  )
}

function Go({ to, note, children }: { to: string; note?: string; children: ReactNode }) {
  return (
    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
      <Link to={to} className="btn-gilt night-btn rounded px-5 py-3 no-underline" style={{ background: C.gilt, color: C.night, fontWeight: 600 }}>
        {children} →
      </Link>
      {note && <span style={{ color: C.muted, fontSize: 13.5 }}>{note}</span>}
    </div>
  )
}

function Tile({ to, title, sub }: { to: string; title: string; sub: string }) {
  return (
    <Link to={to} className="night-btn flex flex-col gap-0.5 rounded border p-3 no-underline" style={{ borderColor: C.line, background: 'rgba(17,20,26,.7)', color: C.ivory }}>
      <span style={{ fontFamily: F.display, fontSize: 17 }}>{title}</span>
      <span style={{ color: C.muted, fontSize: 13 }}>{sub}</span>
    </Link>
  )
}
