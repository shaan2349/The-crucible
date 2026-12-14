import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from '../night/icons'
import { NIGHT as C, NIGHT_FONT as F } from '../night/theme'
import { NightSky } from '../night/NightSky'
import { useAmbience } from '../night/useAmbience'
import { PAPERS, TOPICS, type PaperId, type Topic } from '../data/syllabus'
import { NOTES, type Notes } from '../data/notes'
import { DEPTH, type Depth } from '../data/depth'
import { QUIZZES } from '../data/quizzes'
import { COURSE_CLAIMS } from '../data/courseClaims'
import { questionsFor } from '../data/examQuestions'
import { paragraphTaskFor } from '../data/drills'
import { PHILOSOPHER_TAGS, philosopherById } from '../data/philosophers'
import { loadAttempts, loadCoachLog, loadDefences, loadNotesRead, loadQuizScores, markNotesRead } from '../lib/storage'
import { topicStats, type DeckStats } from '../lib/review'

/**
 * The Library: the OCR A Level Religious Studies course, topic by topic.
 * Each topic page has three tabs: full notes (with the A* layer and the
 * thinkers), its flashcards, and practice (drills, essays, debate).
 */

interface Progress {
  notes: boolean
  quiz: { best: number; of: number } | null
  cards: DeckStats
  essay: number | null
  /** a coached paragraph or a defended judgement on this topic */
  argued: boolean
}

function progressFor(t: Topic): Progress {
  const read = loadNotesRead()
  const quiz = loadQuizScores()[t.id] ?? null
  const qids = new Set(questionsFor(t.id).map((q) => q.id))
  const essays = loadAttempts().filter((a) => qids.has(a.questionId) && a.mode === 'essay')
  const argued = loadCoachLog().some((e) => e.drill === 'paragraph' && e.topic === t.id) || loadDefences().some((d) => d.topic === t.id)
  return { notes: read.includes(t.id), quiz, cards: topicStats(t.id), essay: essays.length ? Math.max(...essays.map((a) => a.marking.total)) : null, argued }
}

/** A topic's cards count as learnt once seven in ten are known. */
const cardsLearnt = (p: Progress) => p.cards.total > 0 && p.cards.known >= Math.ceil(p.cards.total * 0.7)

/** How much of a topic is done, out of four steps: read, learn, argue, write. */
const stepsDone = (p: Progress) => [p.notes, cardsLearnt(p), p.argued, p.essay !== null].filter(Boolean).length

export function Course() {
  useAmbience('hall')
  const { topic: tid } = useParams()
  const navigate = useNavigate()
  const topic = tid ? TOPICS.find((t) => t.id === tid) : undefined

  return createPortal(
    <div className="fixed inset-0 z-[60] flex flex-col" style={{ background: C.night, color: C.ivory, fontFamily: F.ui }}>
      <NightSky />
      <header className="relative z-[1] flex items-center gap-3 border-b px-4 py-2" style={{ borderColor: C.line, background: 'rgba(11,13,17,.7)', paddingTop: 'max(8px, env(safe-area-inset-top))' }}>
        <button type="button" onClick={() => navigate(topic ? '/app/course' : '/app')} className="night-btn flex h-11 w-11 items-center justify-center rounded-full" aria-label={topic ? 'Back to the Library' : 'Back to the hill'}>
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="flex min-w-0 flex-col">
          <h1 className="m-0 truncate" style={{ fontFamily: F.display, fontWeight: 400, fontSize: 19 }}>
            {topic ? topic.title : 'The Library'}
          </h1>
          <span style={{ fontFamily: F.inscr, fontSize: 10, fontWeight: 600, letterSpacing: '.24em', color: C.gilt }}>
            {topic ? `${PAPERS.find((p) => p.id === topic.paper)!.title.toUpperCase()} · YEAR ${topic.year}` : 'OCR A LEVEL RELIGIOUS STUDIES'}
          </span>
        </div>
      </header>
      <main className="relative z-[1] min-h-0 flex-1 overflow-y-auto">{topic ? <TopicPage key={topic.id} topic={topic} /> : <Overview />}</main>
    </div>,
    document.body,
  )
}

/* -------------------------------- the whole course -------------------------------- */

function Overview() {
  const progress = useMemo(() => new Map(TOPICS.map((t) => [t.id, progressFor(t)])), [])
  // carry on with the first topic started but not finished, else the first not finished
  const started = TOPICS.filter((t) => stepsDone(progress.get(t.id)!) > 0 || progress.get(t.id)!.cards.known + progress.get(t.id)!.cards.learning > 0)
  const next = started.find((t) => stepsDone(progress.get(t.id)!) < 4) ?? TOPICS.find((t) => stepsDone(progress.get(t.id)!) < 4)

  return (
    <div className="night-enter mx-auto flex w-full max-w-[860px] flex-col gap-5 px-5 pb-16 pt-6">
      {next && (
        <Link to={`/app/course/${next.id}`} className="panel-stone night-btn flex items-center gap-4 rounded p-5 no-underline" style={{ border: `1px solid ${C.lineStrong}`, color: C.ivory }}>
          <span className="flex flex-1 flex-col gap-1">
            <span style={{ fontFamily: F.inscr, fontSize: 10.5, fontWeight: 600, letterSpacing: '.26em', color: C.gold }}>{started.length ? 'CARRY ON WHERE YOU LEFT OFF' : 'START HERE'}</span>
            <span style={{ fontFamily: F.display, fontSize: 24, lineHeight: 1.15 }}>{next.title}</span>
            <span style={{ fontSize: 14, color: C.muted }}>{nextStepFor(progress.get(next.id)!)}</span>
          </span>
          <ArrowRight className="h-5 w-5 shrink-0" style={{ color: C.gold }} />
        </Link>
      )}

      <details className="rounded border p-4" style={{ borderColor: C.line, background: 'rgba(17,20,26,.6)' }}>
        <summary style={{ cursor: 'pointer', fontFamily: F.display, fontSize: 18, color: C.ivory }}>How to revise with the Crucible</summary>
        <ol className="mb-0 mt-3 flex flex-col gap-2 pl-5" style={{ fontFamily: F.read, fontSize: 15.5, lineHeight: 1.6, color: C.body }}>
          <li>
            <b style={{ color: C.ivory }}>Every day, ten minutes in the Oracle.</b> Review the cards that are due. Missed cards come back sooner; known cards wait longer, so you remember for the exam, not just for tomorrow.
          </li>
          <li>
            <b style={{ color: C.ivory }}>For each topic, four steps.</b> Read the notes (with the A* layer), learn its cards part by part, argue it (a coached paragraph or Defend your judgement), then write a full essay and get it marked.
          </li>
          <li>
            <b style={{ color: C.ivory }}>Practise the skill, not just the content.</b> Most marks are for AO2. Short drills in the Academy train the habits examiners reward: answering the exact question, evaluating, meeting objections, reaching a judgement.
          </li>
          <li>
            <b style={{ color: C.ivory }}>Before the exam, sit mock papers.</b> Two hours, three essays, no notes, marked to OCR’s levels. Use the results to choose what to revise next.
          </li>
        </ol>
        <p className="mb-0 mt-3" style={{ fontSize: 13.5, color: C.muted, lineHeight: 1.5 }}>
          AI marking and coaching are a guide, not a grade: they can be a level out either way, so show your teacher anything that surprises you.
        </p>
      </details>

      <p className="m-0" style={{ fontSize: 14, color: C.muted, lineHeight: 1.5 }}>
        Every topic on the specification, in course order.
      </p>

      {PAPERS.map((paper) => {
        const topics = TOPICS.filter((t) => t.paper === paper.id)
        return (
          <section key={paper.id} className="flex flex-col gap-2.5" aria-labelledby={`p-${paper.id}`}>
            <div className="flex items-baseline justify-between px-1">
              <h2 id={`p-${paper.id}`} className="m-0" style={{ fontFamily: F.display, fontWeight: 400, fontSize: 22 }}>
                {paper.title}
              </h2>
              <span style={{ fontFamily: F.inscr, fontSize: 10, letterSpacing: '.16em', color: C.muted }}>{paper.code}</span>
            </div>
            <ul className="m-0 grid list-none grid-cols-1 gap-2.5 p-0 sm:grid-cols-2">
              {topics.map((t) => (
                <li key={t.id}>
                  <TopicCard topic={t} p={progress.get(t.id)!} paper={paper.id} />
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}

function nextStepFor(p: Progress) {
  if (!p.notes) return 'Next: read the revision notes'
  if (!cardsLearnt(p)) return 'Next: learn the flashcards'
  if (!p.argued) return 'Next: write a coached paragraph or defend a judgement'
  if (p.essay === null) return 'Next: write a 40-mark essay'
  return 'Complete: keep the cards fresh'
}

function TopicCard({ topic, p }: { topic: Topic; p: Progress; paper: PaperId }) {
  const done = stepsDone(p)
  return (
    <Link to={`/app/course/${topic.id}`} className="panel-stone night-btn flex h-full flex-col gap-2 rounded p-4 no-underline" style={{ border: `1px solid ${done === 4 ? C.gilt : C.line}`, color: C.ivory }}>
      <span className="flex items-baseline justify-between gap-2">
        <span style={{ fontFamily: F.display, fontSize: 19, lineHeight: 1.2 }}>{topic.title}</span>
        <span style={{ fontFamily: F.inscr, fontSize: 9.5, fontWeight: 600, letterSpacing: '.14em', color: C.muted, whiteSpace: 'nowrap' }}>YEAR {topic.year}</span>
      </span>
      <span style={{ fontFamily: F.read, fontSize: 14, lineHeight: 1.45, color: C.muted }}>{topic.summary}</span>
      <span className="mt-auto flex items-center gap-2 pt-1">
        <span className="flex gap-1" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <i key={i} className="block h-1.5 w-6 rounded-full" style={{ background: i < done ? C.gold : 'rgba(194,161,94,.18)' }} />
          ))}
        </span>
        <span style={{ fontSize: 12.5, color: done ? C.gold : C.muted }}>{done === 4 ? 'Complete' : `${done} of 4 done`}</span>
      </span>
    </Link>
  )
}

/* -------------------------------- one topic -------------------------------- */

type Tab = 'notes' | 'cards' | 'practice'
const TABS: { id: Tab; name: string }[] = [
  { id: 'notes', name: 'Notes' },
  { id: 'cards', name: 'Cards' },
  { id: 'practice', name: 'Practice' },
]

function TopicPage({ topic }: { topic: Topic }) {
  const notes = NOTES[topic.id]
  const [p, setP] = useState(() => progressFor(topic))
  const [params, setParams] = useSearchParams()
  const tab: Tab = (TABS.find((t) => t.id === params.get('tab'))?.id ?? 'notes') as Tab
  const quiz = QUIZZES[topic.id]
  const claims = COURSE_CLAIMS[topic.id] ?? []
  const questions = questionsFor(topic.id)
  const para = paragraphTaskFor(topic.id)

  useEffect(() => {
    document.querySelector('main')?.scrollTo({ top: 0 })
  }, [topic.id, tab])

  return (
    <div className="night-enter mx-auto flex w-full max-w-[760px] flex-col gap-6 px-5 pb-20 pt-4">
      <section className="flex flex-col gap-3">
        <Steps p={p} />
        <div role="tablist" aria-label="Topic sections" className="flex gap-1 rounded-full border p-1" style={{ borderColor: C.line, background: 'rgba(11,13,17,.6)' }}>
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              type="button"
              aria-selected={tab === t.id}
              onClick={() => setParams(t.id === 'notes' ? {} : { tab: t.id }, { replace: true })}
              className="night-btn min-h-[40px] flex-1 rounded-full"
              style={tab === t.id ? { background: C.gilt, color: C.night, fontWeight: 600 } : { color: C.body }}
            >
              {t.name}
            </button>
          ))}
        </div>
      </section>

      {tab === 'notes' && (
        <>
          {notes ? (
            <>
              <NotesView notes={notes} />
              <button
                type="button"
                onClick={() => {
                  markNotesRead(topic.id)
                  setP(progressFor(topic))
                }}
                disabled={p.notes}
                className="btn-bronze night-btn min-h-[46px] rounded border disabled:opacity-60"
                style={{ borderColor: C.lineStrong, color: '#E9D5A6' }}
              >
                {p.notes ? '✓ Notes read' : 'I’ve read these notes'}
              </button>
            </>
          ) : (
            <p className="m-0" style={{ fontFamily: F.read, fontStyle: 'italic', color: C.muted }}>
              Notes for this topic are on their way.
            </p>
          )}

          {DEPTH[topic.id] && (
            <Section title="Aiming for an A*">
              <DepthView depth={DEPTH[topic.id]} />
            </Section>
          )}

          <Section title="The thinkers">
            <div className="flex flex-wrap gap-2">
              {topic.thinkers.map((id) => {
                const ph = philosopherById(id)
                if (!ph) return null
                return (
                  <Link key={id} to={`/app/hall?thinker=${id}`} className="panel-stone night-btn flex flex-col rounded px-3.5 py-2.5 no-underline" style={{ border: `1px solid ${C.line}`, color: C.ivory }}>
                    <span style={{ fontFamily: F.display, fontSize: 16.5 }}>{ph.name}</span>
                    <span style={{ fontFamily: F.inscr, fontSize: 9.5, fontWeight: 600, letterSpacing: '.14em', color: C.gilt }}>{(PHILOSOPHER_TAGS[id] ?? '').toUpperCase()}</span>
                  </Link>
                )
              })}
            </div>
          </Section>
        </>
      )}

      {tab === 'cards' && (
        <Section title="Test yourself">
          {p.cards.total > 0 && (
            <Action
              to={`/app/cards/${topic.id}`}
              label={`Flashcards · ${p.cards.total} cards`}
              note={p.cards.known || p.cards.learning ? `${p.cards.known} known, ${p.cards.learning} still learning. Cards come back just before you would forget them.` : 'Key terms, scholars, quotations and arguments'}
            />
          )}
          {quiz && <Action to={`/app/academy/quiz/${topic.id}`} label={`Quick quiz · ${quiz.length} questions`} note={p.quiz ? `Your best: ${p.quiz.best}/${p.quiz.of}` : 'A quick check of the essentials'} />}
        </Section>
      )}

      {tab === 'practice' && (
        <>
          <Section title="Write">
            {para && <Action to={`/app/coach/paragraph/${para.id}`} label="Paragraph drill" note="One evaluative paragraph, coached, then rewritten, with model paragraphs to compare" />}
            <Action to={`/app/defend/${topic.id}`} label="Defend your judgement" note="Three thinkers object; you answer each in writing" />
          </Section>
          <Section title="40-mark questions">
            {questions.map((q) => (
              <Action key={q.id} to={`/app/academy/${q.id}`} label={q.text} note="Write an essay or a plan, and get it marked" />
            ))}
          </Section>
          <Section title="Talk and debate">
            <Link
              to="/app/symposium"
              state={{ withIds: topic.thinkers.filter((id) => philosopherById(id)).slice(0, 3), prefill: `Help me understand ${topic.title.toLowerCase()} for my A Level. ` }}
              className="panel-stone night-btn flex items-center gap-3 rounded p-3.5 no-underline"
              style={{ border: `1px solid ${C.line}`, color: C.ivory }}
            >
              <span className="flex flex-1 flex-col gap-0.5">
                <span style={{ fontFamily: F.read, fontSize: 16, lineHeight: 1.4 }}>Talk it through at the Symposium</span>
                <span style={{ fontSize: 13, color: C.muted }}>{topic.thinkers.map((id) => philosopherById(id)?.name).filter(Boolean).slice(0, 3).join(', ')}</span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0" style={{ color: C.gilt }} />
            </Link>
            {claims.slice(0, 2).map((c, i) => (
              <Action key={c} to={`/app/debate?topic=${topic.id}&claim=${i}`} label={c} note="A spoken debate in the 3D Temple" />
            ))}
          </Section>
        </>
      )}
    </div>
  )
}

function Steps({ p }: { p: Progress }) {
  const items: [string, boolean][] = [
    ['Notes read', p.notes],
    [`Cards: ${p.cards.known}/${p.cards.total} known`, cardsLearnt(p)],
    ['Argued it', p.argued],
    [p.essay !== null ? `Best essay: ${p.essay}/40` : 'Essay marked', p.essay !== null],
  ]
  return (
    <div className="flex flex-wrap gap-2" aria-label="Your progress on this topic">
      {items.map(([label, done]) => (
        <span key={label} className="rounded-full border px-3 py-1" style={{ borderColor: done ? C.gilt : C.line, color: done ? C.gold : C.muted, fontSize: 13 }}>
          {done ? '✓ ' : ''}
          {label}
        </span>
      ))}
    </div>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3 border-t pt-5" style={{ borderColor: C.line }}>
      <h2 className="m-0" style={{ fontFamily: F.display, fontWeight: 400, fontSize: 24 }}>
        {title}
      </h2>
      {children}
    </section>
  )
}

function Action({ to, label, note }: { to: string; label: string; note: string }) {
  return (
    <Link to={to} className="panel-stone night-btn flex items-center gap-3 rounded p-3.5 no-underline" style={{ border: `1px solid ${C.line}`, color: C.ivory }}>
      <span className="flex flex-1 flex-col gap-0.5">
        <span style={{ fontFamily: F.read, fontSize: 16, lineHeight: 1.4 }}>{label}</span>
        <span style={{ fontSize: 13, color: C.muted }}>{note}</span>
      </span>
      <ArrowRight className="h-4 w-4 shrink-0" style={{ color: C.gilt }} />
    </Link>
  )
}

/** The notes: overview, key ideas, key terms, both sides, exam tips. */
export function NotesView({ notes }: { notes: Notes }) {
  const label = (t: string) => <span style={{ fontFamily: F.inscr, fontSize: 10.5, fontWeight: 600, letterSpacing: '.22em', color: C.gilt }}>{t}</span>
  return (
    <div className="flex flex-col gap-4">
      <p className="m-0 rounded p-4" style={{ background: 'rgba(194,161,94,.08)', border: `1px solid ${C.line}`, fontFamily: F.read, fontSize: 16.5, lineHeight: 1.6, color: C.ivory }}>
        {notes.overview}
      </p>
      {notes.sections.length > 3 && (
        <nav aria-label="Contents" className="flex flex-col gap-1.5 rounded p-4" style={{ border: `1px solid ${C.line}` }}>
          {label('CONTENTS')}
          <ol className="m-0 flex flex-col gap-1 pl-5" style={{ fontSize: 15, lineHeight: 1.45 }}>
            {notes.sections.map((s, i) => (
              <li key={s.heading}>
                <button
                  type="button"
                  onClick={() => document.getElementById(`sec-${i}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                  className="night-btn text-left underline decoration-transparent hover:decoration-current"
                  style={{ color: C.body, background: 'none' }}
                >
                  {s.heading}
                </button>
              </li>
            ))}
          </ol>
        </nav>
      )}
      {notes.sections.map((s, i) => (
        <div key={s.heading} id={`sec-${i}`} className="panel-stone flex scroll-mt-4 flex-col gap-2 rounded p-4" style={{ border: `1px solid ${C.line}` }}>
          <h3 className="m-0" style={{ fontFamily: F.display, fontWeight: 400, fontSize: 19 }}>
            {s.heading}
          </h3>
          {s.body?.map((para) => (
            <p key={para} className="m-0" style={{ fontFamily: F.read, fontSize: 16, lineHeight: 1.7, color: C.body }}>
              {para}
            </p>
          ))}
          {s.points && (
            <ul className="m-0 flex flex-col gap-1.5 pl-5" style={{ fontFamily: F.read, fontSize: 15.5, lineHeight: 1.6, color: C.body }}>
              {s.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          )}
          {s.quotes?.map(([q, src]) => (
            <blockquote key={q} className="m-0 border-l-2 py-1 pl-3" style={{ borderColor: C.gilt }}>
              <p className="m-0" style={{ fontFamily: F.read, fontStyle: 'italic', fontSize: 16, lineHeight: 1.55, color: C.ivory }}>“{q}”</p>
              <cite style={{ fontStyle: 'normal', fontSize: 13, color: C.muted }}>{src}</cite>
            </blockquote>
          ))}
          {s.evaluate?.length ? (
            <div className="mt-1 flex flex-col gap-1.5 rounded p-3" style={{ background: 'rgba(171,164,236,.07)', border: '1px solid rgba(171,164,236,.3)' }}>
              <span style={{ fontFamily: F.inscr, fontSize: 10, fontWeight: 600, letterSpacing: '.22em', color: C.iris }}>EVALUATE</span>
              <ul className="m-0 flex flex-col gap-1.5 pl-5" style={{ fontFamily: F.read, fontSize: 15.5, lineHeight: 1.6, color: C.body }}>
                {s.evaluate.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      ))}
      <div className="flex flex-col gap-2">
        {label('KEY TERMS')}
        <dl className="m-0 grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-[auto_1fr]" style={{ fontFamily: F.read, fontSize: 15, lineHeight: 1.5 }}>
          {notes.terms.map(([term, meaning]) => (
            <div key={term} className="contents">
              <dt style={{ color: C.gold }}>{term}</dt>
              <dd className="m-0" style={{ color: C.body }}>
                {meaning}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {([
          [notes.evaluation.forLabel ?? 'For', notes.evaluation.for, '#7FC4A6'],
          [notes.evaluation.againstLabel ?? 'Against', notes.evaluation.against, '#E07A62'],
        ] as const).map(([t, pts, colour]) => (
          <div key={t} className="flex flex-col gap-2 rounded p-4" style={{ border: `1px solid ${C.line}`, borderTop: `2px solid ${colour}` }}>
            <span style={{ fontFamily: F.inscr, fontSize: 10.5, fontWeight: 600, letterSpacing: '.2em', color: colour }}>{t.toUpperCase()}</span>
            <ul className="m-0 flex flex-col gap-1.5 pl-5" style={{ fontFamily: F.read, fontSize: 15, lineHeight: 1.55, color: C.body }}>
              {pts.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-2 rounded p-4" style={{ background: 'rgba(194,161,94,.1)', border: `1px solid ${C.lineStrong}` }}>
        {label('IN THE EXAM')}
        <ul className="m-0 flex flex-col gap-1.5 pl-5" style={{ fontFamily: F.read, fontSize: 15.5, lineHeight: 1.55, color: C.ivory }}>
          {notes.examTips.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/** The A* layer: lines of argument, scholars in conversation, set texts, mistakes and links. */
export function DepthView({ depth }: { depth: Depth }) {
  const h = (t: string) => (
    <h3 className="m-0 mt-1" style={{ fontFamily: F.inscr, fontSize: 10, fontWeight: 600, letterSpacing: '.22em', color: C.gilt }}>
      {t}
    </h3>
  )
  const body = { fontFamily: F.read, fontSize: 15.5, lineHeight: 1.6, color: C.body } as const
  return (
    <div className="flex flex-col gap-3">
      <p className="m-0" style={{ ...body, color: C.muted, fontSize: 14.5 }}>
        Top-band essays argue a line from start to finish, set scholars against each other, and know the set texts. Use these to choose your line.
      </p>
      {h('THREE LINES YOU COULD ARGUE')}
      {depth.lines.map((l, i) => (
        <div key={l.thesis} className="flex flex-col gap-1 rounded border p-3" style={{ borderColor: C.line, background: 'rgba(17,20,26,.6)' }}>
          <span style={{ fontFamily: F.display, fontSize: 17, lineHeight: 1.3, color: C.ivory }}>
            {i + 1}. {l.thesis}
          </span>
          <span style={body}>
            <b style={{ fontFamily: F.ui, color: C.sage, fontSize: 13.5 }}>Your best evidence:</b> {l.evidence}
          </span>
          <span style={body}>
            <b style={{ fontFamily: F.ui, color: C.gold, fontSize: 13.5 }}>You must answer:</b> {l.mustAnswer}
          </span>
        </div>
      ))}
      {h('SCHOLARS IN CONVERSATION')}
      <ul className="m-0 flex flex-col gap-1.5 pl-5" style={body}>
        {depth.conversations.map((c) => (
          <li key={c.who + c.replyTo}>
            <b style={{ color: C.ivory }}>{c.who}</b> <span style={{ color: C.muted }}>replying to</span> <b style={{ color: C.ivory }}>{c.replyTo}</b>: {c.point}
          </li>
        ))}
      </ul>
      {depth.texts?.length ? (
        <>
          {h('THE TEXTS THEMSELVES')}
          <ul className="m-0 flex flex-col gap-1.5 pl-5" style={body}>
            {depth.texts.map((t) => (
              <li key={t.text}>
                <i style={{ color: C.ivory }}>{t.text}</i>: {t.claim}
              </li>
            ))}
          </ul>
        </>
      ) : null}
      {h('MISTAKES THAT COST MARKS')}
      <ul className="m-0 flex flex-col gap-1.5 pl-5" style={body}>
        {depth.mistakes.map((m) => (
          <li key={m}>{m}</li>
        ))}
      </ul>
      {h('LINKS THAT STRENGTHEN AN ARGUMENT')}
      <ul className="m-0 flex flex-col gap-1.5 pl-5" style={body}>
        {depth.links.map((l) => {
          const t = TOPICS.find((x) => x.id === l.topic)
          return (
            <li key={l.topic}>
              {t ? (
                <Link to={`/app/course/${t.id}`} style={{ color: C.gold }}>
                  {t.title}
                </Link>
              ) : (
                l.topic
              )}
              : {l.link}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
