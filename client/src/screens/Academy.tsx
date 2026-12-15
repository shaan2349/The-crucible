import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { TabBar } from '../night/TabBar'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from '../night/icons'
import { NIGHT as C, NIGHT_FONT as F } from '../night/theme'
import { NightSky } from '../night/NightSky'
import { Thinking } from '../night/Thinking'
import { useAmbience } from '../night/useAmbience'
import { mindful } from '../night/support'
import { PAPERS, TOPICS, type PaperId, type Topic } from '../data/syllabus'
import { EXAM_QUESTIONS, questionsFor, type ExamQuestion } from '../data/examQuestions'
import { philosopherById } from '../data/philosophers'
import { loadAttempts, loadDraft, loadQuizScores, saveAttempt, saveDraft, saveQuizScore, type EssayAttempt } from '../lib/storage'
import { QUIZZES } from '../data/quizzes'
import * as api from '../lib/api'
import { indicativeFor } from '../data/depth'

/**
 * The Academy: exam practice for OCR A Level Religious Studies. Pick a
 * topic and a 40-mark question, write an essay (or just a plan), and get it
 * marked the way an examiner would: a level and mark for knowledge (AO1, out
 * of 16) and for evaluation (AO2, out of 24), with specific things to fix.
 */

const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI']
const topicOf = (q: ExamQuestion) => TOPICS.find((t) => t.id === q.topic)!
const paperOf = (t: Topic) => PAPERS.find((p) => p.id === t.paper)!

export function Academy() {
  useAmbience('hall')
  const { qid, topic: quizTopic } = useParams()
  const navigate = useNavigate()
  const question = qid ? EXAM_QUESTIONS.find((q) => q.id === qid) : undefined
  const quiz = quizTopic && QUIZZES[quizTopic] ? TOPICS.find((t) => t.id === quizTopic) : undefined
  const [attempts, setAttempts] = useState(() => loadAttempts())

  return createPortal(
    <div className="fixed inset-0 z-[60] flex flex-col" style={{ background: C.night, color: C.ivory, fontFamily: F.ui }}>
      <NightSky />
      <header className="relative z-[1] flex items-center gap-3 border-b px-4 py-2" style={{ borderColor: C.line, background: 'rgba(11,13,17,.7)', paddingTop: 'max(8px, env(safe-area-inset-top))' }}>
        <button
          type="button"
          onClick={() => navigate(question || quiz ? '/app/academy' : '/app/coach')}
          className="night-btn flex h-11 w-11 items-center justify-center rounded-full"
          aria-label={question || quiz ? 'Back to the question bank' : 'Back to Practice'}
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="flex flex-col">
          <h1 className="m-0" style={{ fontFamily: F.display, fontWeight: 400, fontSize: 19 }}>
            {question ? 'Essay' : quiz ? 'Quick quiz' : 'Question bank'}
          </h1>
          <span style={{ fontFamily: F.inscr, fontSize: 10, fontWeight: 600, letterSpacing: '.26em', color: C.gilt }}>
            {question ? `${paperOf(topicOf(question)).short.toUpperCase()} · YEAR ${topicOf(question).year}` : quiz ? `QUICK QUIZ · ${quiz.title.toUpperCase()}` : 'EVERY 40-MARK QUESTION'}
          </span>
        </div>
      </header>
      <main className="relative z-[1] min-h-0 flex-1 overflow-y-auto">
        {quiz ? (
          <Quiz key={quiz.id} topic={quiz} />
        ) : question ? (
          <Practice
            key={question.id}
            question={question}
            attempts={attempts.filter((a) => a.questionId === question.id)}
            onMarked={(a) => {
              saveAttempt(a)
              setAttempts(loadAttempts())
            }}
            onAnother={() => {
              const same = questionsFor(question.topic).filter((x) => x.id !== question.id)
              const next = same.find((x) => !attempts.some((a) => a.questionId === x.id)) ?? same[0] ?? EXAM_QUESTIONS[0]
              navigate(`/app/academy/${next.id}`)
            }}
          />
        ) : (
          <Library attempts={attempts} />
        )}
      </main>
      {!question && <TabBar />}
    </div>,
    document.body,
  )
}

/* --------------------------------- the library -------------------------------- */

function Library({ attempts }: { attempts: EssayAttempt[] }) {
  const [paper, setPaper] = useState<PaperId>('philosophy')
  const topics = TOPICS.filter((t) => t.paper === paper)
  const [quizScores] = useState(() => loadQuizScores())
  const best = useMemo(() => {
    const m = new Map<string, number>()
    for (const a of attempts) if (a.mode === 'essay') m.set(a.questionId, Math.max(m.get(a.questionId) ?? 0, a.marking.total))
    return m
  }, [attempts])
  const essays = attempts.filter((a) => a.mode === 'essay')
  const recent = essays.slice(-5)
  const average = recent.length ? Math.round(recent.reduce((s, a) => s + a.marking.total, 0) / recent.length) : null

  return (
    <div className="night-enter mx-auto flex w-full max-w-[860px] flex-col gap-5 px-5 pb-16 pt-6">
      <section className="panel-stone flex flex-col gap-3 rounded p-5" style={{ border: `1px solid ${C.lineStrong}` }}>
        <span style={{ fontFamily: F.inscr, fontSize: 10.5, fontWeight: 600, letterSpacing: '.26em', color: C.gold }}>HOW YOU ARE MARKED</span>
        <p className="m-0" style={{ fontFamily: F.read, fontSize: 16, lineHeight: 1.6, color: C.body }}>
          Every question on the OCR papers is a 40-mark essay: <b style={{ color: C.ivory }}>16 marks for knowledge and understanding (AO1)</b> and{' '}
          <b style={{ color: C.ivory }}>24 for analysis and evaluation (AO2)</b>. You answer three in two hours, so about 40 minutes each. Arguing well is worth more than knowing a lot.
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-1" style={{ fontSize: 13.5, color: C.muted }}>
          <span>{essays.length} essay{essays.length === 1 ? '' : 's'} marked</span>
          {average !== null && <span>Average of your last {recent.length}: <b style={{ color: C.gold }}>{average}/40</b></span>}
          <span>{attempts.filter((a) => a.mode === 'plan').length} plans</span>
        </div>
      </section>

      <div className="flex flex-col gap-2.5">
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Paper">
          {PAPERS.map((p) => (
            <Pill key={p.id} on={paper === p.id} onClick={() => setPaper(p.id)}>
              {p.title}
            </Pill>
          ))}
        </div>
      </div>

      {topics.map((t) => (
        <section key={t.id} className="flex flex-col gap-2" aria-labelledby={`t-${t.id}`}>
          <div className="flex flex-col gap-0.5 px-1">
            <h2 id={`t-${t.id}`} className="m-0" style={{ fontFamily: F.display, fontWeight: 400, fontSize: 22 }}>
              {t.title} <span style={{ fontFamily: F.inscr, fontSize: 10, fontWeight: 600, letterSpacing: '.14em', color: C.muted, verticalAlign: 'middle' }}>YEAR {t.year}</span>
            </h2>
            <span style={{ fontFamily: F.read, fontSize: 14, color: C.muted }}>{t.summary}</span>
            {QUIZZES[t.id] && (
              <Link to={`/app/academy/quiz/${t.id}`} className="mt-1 self-start rounded-full border px-3 py-1.5 no-underline" style={{ borderColor: C.line, color: C.gold, fontSize: 13.5 }}>
                Quick quiz · {QUIZZES[t.id].length} questions
                {quizScores[t.id] ? ` · best ${quizScores[t.id].best}/${quizScores[t.id].of}` : ''}
              </Link>
            )}
          </div>
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {questionsFor(t.id).map((q) => {
              const b = best.get(q.id)
              return (
                <li key={q.id}>
                  <Link
                    to={`/app/academy/${q.id}`}
                    className="panel-stone night-btn flex items-center gap-3 rounded p-3.5 no-underline"
                    style={{ border: `1px solid ${C.line}`, color: C.ivory }}
                  >
                    <span className="flex-1" style={{ fontFamily: F.read, fontSize: 16, lineHeight: 1.45 }}>
                      {q.text}
                    </span>
                    {b !== undefined ? (
                      <span className="shrink-0 rounded-full px-2.5 py-1" style={{ fontFamily: F.inscr, fontSize: 11, fontWeight: 700, color: C.night, background: C.gold }}>
                        {b}/40
                      </span>
                    ) : (
                      <ArrowRight className="h-4 w-4 shrink-0" style={{ color: C.gilt }} />
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>
        </section>
      ))}
    </div>
  )
}

function Pill({ on, onClick, children, small }: { on: boolean; onClick: () => void; children: ReactNode; small?: boolean }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={on}
      onClick={onClick}
      className={`${on ? 'btn-gilt ' : 'btn-bronze '}night-btn rounded-full border px-3.5 ${small ? 'min-h-[34px] text-[13px]' : 'min-h-[40px] text-sm'}`}
      style={on ? { background: C.gilt, borderColor: C.gilt, color: C.night, fontWeight: 600 } : { borderColor: C.line, color: C.body }}
    >
      {children}
    </button>
  )
}

/* -------------------------------- writing an essay ------------------------------- */

function Practice({ question, attempts, onMarked, onAnother }: { question: ExamQuestion; attempts: EssayAttempt[]; onMarked: (a: EssayAttempt) => void; onAnother: () => void }) {
  const topic = topicOf(question)
  const [mode, setMode] = useState<'essay' | 'plan'>(() => (new URLSearchParams(window.location.search).get('mode') === 'plan' ? 'plan' : 'essay'))
  const [text, setText] = useState(() => loadDraft(question.id, mode))
  const [marking, setMarking] = useState<Partial<api.Marking> | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [hints, setHints] = useState(false)
  const timer = useTimer()
  const feedbackRef = useRef<HTMLDivElement>(null)
  const words = text.trim() ? text.trim().split(/\s+/).length : 0

  // keep the draft as you type, so nothing is lost
  useEffect(() => {
    const id = window.setTimeout(() => saveDraft(question.id, mode, text), 400)
    return () => window.clearTimeout(id)
  }, [text, mode, question.id])

  function switchMode(m: 'essay' | 'plan') {
    if (m === mode) return
    saveDraft(question.id, mode, text)
    setMode(m)
    setText(loadDraft(question.id, m))
    setMarking(null)
    setError(null)
    timer.reset()
  }

  async function mark() {
    if (busy || !text.trim()) return
    if (!(await mindful(text))) return
    setBusy(true)
    setError(null)
    setMarking(null)
    timer.pause()
    window.setTimeout(() => feedbackRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100)
    try {
      const m = await api.markEssay(
        {
          question: question.text,
          answer: text,
          mode,
          topic: {
            title: topic.title,
            summary: topic.summary,
            debates: topic.debates,
            thinkers: topic.thinkers.map((id) => philosopherById(id)?.name ?? id).concat(topic.alsoNamed ?? []),
            paper: `${paperOf(topic).code} ${paperOf(topic).title}`,
            year: topic.year,
            indicative: indicativeFor(topic.id),
          },
        },
        (part) => setMarking(part),
      )
      setMarking(m)
      onMarked({ questionId: question.id, mode, answer: text, seconds: timer.used || undefined, marking: m, at: Date.now() })
    } catch (e) {
      setMarking(null)
      setError((e as Error)?.message || 'Your essay could not be marked just now.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-[760px] flex-col gap-5 px-5 pb-20 pt-6">
      <div className="night-enter flex flex-col gap-2">
        <span style={{ fontFamily: F.inscr, fontSize: 10.5, fontWeight: 600, letterSpacing: '.24em', color: C.gilt }}>
          {topic.title.toUpperCase()} · 40 MARKS
        </span>
        <h2 className="m-0" style={{ fontFamily: F.display, fontWeight: 400, fontSize: 'clamp(24px, 5.5vw, 32px)', lineHeight: 1.2, textWrap: 'balance' }}>
          {question.text}
        </h2>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="flex gap-2" role="radiogroup" aria-label="Write an essay or a plan">
          <Pill on={mode === 'essay'} onClick={() => switchMode('essay')} small>
            Full essay
          </Pill>
          <Pill on={mode === 'plan'} onClick={() => switchMode('plan')} small>
            Just a plan
          </Pill>
        </div>
        <span className="ml-auto flex items-center gap-2">
          {timer.running || timer.used ? (
            <span style={{ fontFamily: F.inscr, fontSize: 14, fontWeight: 700, letterSpacing: '.08em', color: timer.left <= 300 ? C.ember : C.gold }} aria-live="off">
              {fmt(timer.left)}
            </span>
          ) : null}
          <button
            type="button"
            onClick={() => (timer.running ? timer.pause() : timer.start(mode === 'plan' ? 10 * 60 : 40 * 60))}
            className="btn-bronze night-btn min-h-[34px] rounded-full border px-3 text-[13px]"
            style={{ borderColor: C.line, color: C.body }}
          >
            {timer.running ? 'Pause timer' : timer.used ? 'Resume timer' : mode === 'plan' ? 'Start 10-minute timer' : 'Start 40-minute timer'}
          </button>
        </span>
      </div>

      <div className="panel-stone rounded" style={{ border: `1px solid ${C.line}` }}>
        <button type="button" onClick={() => setHints(!hints)} aria-expanded={hints} className="night-btn flex w-full items-center justify-between px-4 py-3 text-left" style={{ color: C.gilt }}>
          <span style={{ fontFamily: F.inscr, fontSize: 10.5, fontWeight: 600, letterSpacing: '.22em' }}>WHAT THE COURSE COVERS HERE</span>
          <span aria-hidden="true">{hints ? '−' : '+'}</span>
        </button>
        {hints && (
          <div className="flex flex-col gap-2.5 border-t px-4 pb-4 pt-3" style={{ borderColor: C.line, fontFamily: F.read, fontSize: 15, lineHeight: 1.55, color: C.body }}>
            <p className="m-0">{topic.summary}</p>
            <p className="m-0">
              <span style={{ color: C.gilt }}>Thinkers to use: </span>
              {topic.thinkers.map((id) => philosopherById(id)?.name ?? id).concat(topic.alsoNamed ?? []).join(', ')}
            </p>
            <div>
              <span style={{ color: C.gilt }}>Debates the exam can ask about:</span>
              <ul className="m-0 mt-1 pl-5">
                {topic.debates.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
            <p className="m-0" style={{ fontSize: 14, color: C.muted }}>
              A strong answer makes a clear argument from the start, weighs the best points on each side, and reaches a justified judgement.
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="academy-text" style={{ fontFamily: F.inscr, fontSize: 10.5, fontWeight: 600, letterSpacing: '.24em', color: C.gilt }}>
          {mode === 'plan' ? 'YOUR PLAN' : 'YOUR ESSAY'}
        </label>
        <textarea
          id="academy-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={mode === 'plan' ? 9 : 16}
          placeholder={
            mode === 'plan'
              ? 'Your thesis in one line, then each paragraph: the point, the thinker, the counter-argument, your judgement. Finish with your conclusion.'
              : 'Write your answer as you would in the exam: an introduction that answers the question, paragraphs that argue and evaluate, and a justified conclusion.'
          }
          className="panel-stone w-full resize-y rounded p-4 outline-none"
          style={{ border: `1px solid ${C.lineStrong}`, color: C.ivory, fontFamily: F.read, fontSize: 16.5, lineHeight: 1.65 }}
        />
        <div className="flex items-center justify-between" style={{ fontSize: 13, color: C.muted }}>
          <span>
            {words} word{words === 1 ? '' : 's'}
            {mode === 'essay' && words > 0 && words < 400 ? ' · top-level exam essays are usually 900 words or more' : ''}
          </span>
          <span>Saved as you type</span>
        </div>
      </div>

      <button
        type="button"
        onClick={mark}
        disabled={busy || words < (mode === 'plan' ? 8 : 25)}
        className="btn-gilt night-btn min-h-[52px] rounded disabled:opacity-40"
        style={{ background: C.gilt, color: C.night, fontWeight: 600, fontSize: 16 }}
      >
        {busy ? 'Marking…' : mode === 'plan' ? 'Mark my plan' : 'Mark my essay'}
      </button>

      <div ref={feedbackRef} style={{ scrollMarginTop: 80 }} />
      {busy && !marking?.verdict && (
        <div className="flex justify-center py-2">
          <Thinking text="The examiner is reading your answer" eta={20} />
        </div>
      )}
      {error && (
        <p className="m-0 text-center" style={{ fontFamily: F.read, color: C.ember }}>
          {error}
        </p>
      )}
      {marking?.verdict && <Feedback m={marking} live={busy} mode={mode} />}
      {marking && !busy && (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <button type="button" onClick={() => { setMarking(null); window.scrollTo({ top: 0 }) }} className="btn-bronze night-btn min-h-[48px] rounded border" style={{ borderColor: C.lineStrong, color: '#E9D5A6' }}>
            Improve this answer
          </button>
          <button type="button" onClick={onAnother} className="btn-gilt night-btn min-h-[48px] rounded" style={{ background: C.gilt, color: C.night, fontWeight: 600 }}>
            Try another question
          </button>
        </div>
      )}

      {attempts.length > 0 && (
        <section className="flex flex-col gap-2 pt-2" aria-label="Your earlier attempts">
          <span style={{ fontFamily: F.inscr, fontSize: 10.5, fontWeight: 600, letterSpacing: '.24em', color: C.gilt }}>YOUR EARLIER ATTEMPTS</span>
          {attempts
            .slice()
            .reverse()
            .map((a) => (
              <div key={a.at} className="panel-stone flex items-center gap-3 rounded px-3.5 py-2.5" style={{ border: `1px solid ${C.line}` }}>
                <span style={{ fontFamily: F.inscr, fontSize: 12, fontWeight: 700, color: C.gold }}>{a.marking.total}/40</span>
                <span style={{ fontSize: 13, color: C.muted }}>
                  {a.mode === 'plan' ? 'Plan' : 'Essay'} · AO1 L{a.marking.ao1.level} · AO2 L{a.marking.ao2.level} · {new Date(a.at).toLocaleDateString()}
                </span>
              </div>
            ))}
        </section>
      )}
    </div>
  )
}

/** The examiner's report: two levels and marks, then what to do about them. */
function Feedback({ m, live, mode }: { m: Partial<api.Marking>; live: boolean; mode: 'essay' | 'plan' }) {
  const ao1 = m.ao1
  const ao2 = m.ao2
  const total = ao1 && ao2 && Number.isFinite(ao1.mark) && Number.isFinite(ao2.mark) ? ao1.mark + ao2.mark : null
  return (
    <section className="night-enter panel-stone flex flex-col gap-4 rounded p-5" style={{ border: `1px solid ${C.lineStrong}` }} aria-live="polite">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span style={{ fontFamily: F.inscr, fontSize: 10.5, fontWeight: 600, letterSpacing: '.24em', color: C.gold }}>
            {mode === 'plan' ? 'LIKELY MARK FOR THIS PLAN' : 'THE EXAMINER’S MARK'}
          </span>
          <p className="m-0" style={{ fontFamily: F.display, fontSize: 19, lineHeight: 1.35 }}>
            {m.verdict}
          </p>
        </div>
        {total !== null && (
          <span className="shrink-0 text-right" style={{ fontFamily: F.display, fontSize: 40, lineHeight: 1, color: C.gold }}>
            {total}
            <span style={{ fontSize: 18, color: C.muted }}>/40</span>
          </span>
        )}
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Band label="AO1 · KNOWLEDGE" part={ao1} max={16} />
        <Band label="AO2 · EVALUATION" part={ao2} max={24} />
      </div>
      <List label="WHAT EARNED MARKS" items={m.strengths} colour="#7FC4A6" />
      <List label="TO RAISE YOUR MARK" items={m.improvements} colour={C.gold} />
      <List label="COURSE MATERIAL YOU COULD HAVE USED" items={m.missing} colour={C.gilt} />
      {m.nextStep && (
        <div className="rounded p-3.5" style={{ background: 'rgba(194,161,94,.1)', border: `1px solid ${C.line}` }}>
          <span style={{ fontFamily: F.inscr, fontSize: 10, fontWeight: 600, letterSpacing: '.22em', color: C.gold }}>NEXT TIME</span>
          <p className="m-0 mt-1" style={{ fontFamily: F.read, fontSize: 16, lineHeight: 1.5, color: C.ivory }}>
            {m.nextStep}
          </p>
        </div>
      )}
      <p className="m-0" style={{ fontSize: 12.5, lineHeight: 1.5, color: C.muted }}>
        {live ? 'Still marking…' : 'An AI estimate using OCR’s level descriptors, to help you practise. Your teacher’s marking is what counts.'}
      </p>
    </section>
  )
}

function Band({ label, part, max }: { label: string; part?: { level?: number; mark?: number; comment?: string }; max: number }) {
  const ok = part && Number.isFinite(part.mark)
  return (
    <div className="flex flex-col gap-1.5 rounded p-3.5" style={{ border: `1px solid ${C.line}` }}>
      <div className="flex items-baseline justify-between">
        <span style={{ fontFamily: F.inscr, fontSize: 10, fontWeight: 600, letterSpacing: '.2em', color: C.gilt }}>{label}</span>
        {ok && (
          <span style={{ fontFamily: F.inscr, fontSize: 13, fontWeight: 700, color: C.ivory }}>
            Level {ROMAN[part!.level ?? 0] || '0'} · {part!.mark}/{max}
          </span>
        )}
      </div>
      <span className="relative h-1.5 overflow-hidden rounded-full" style={{ background: 'rgba(194,161,94,.15)' }}>
        <span className="absolute inset-y-0 left-0 rounded-full" style={{ width: ok ? `${(part!.mark! / max) * 100}%` : '0%', background: 'linear-gradient(90deg, #a8843c, #f0cf86)', transition: 'width .8s ease' }} />
      </span>
      {part?.comment && (
        <p className="m-0" style={{ fontFamily: F.read, fontSize: 14.5, lineHeight: 1.5, color: C.body }}>
          {part.comment}
        </p>
      )}
    </div>
  )
}

function List({ label, items, colour }: { label: string; items?: string[]; colour: string }) {
  if (!items?.length) return null
  return (
    <div className="flex flex-col gap-1.5">
      <span style={{ fontFamily: F.inscr, fontSize: 10, fontWeight: 600, letterSpacing: '.22em', color: colour }}>{label}</span>
      <ul className="m-0 flex flex-col gap-1.5 pl-5" style={{ fontFamily: F.read, fontSize: 15.5, lineHeight: 1.55, color: C.ivory }}>
        {items.map((x, i) => (
          <li key={i}>{x}</li>
        ))}
      </ul>
    </div>
  )
}

/* ---------------------------------- the timer --------------------------------- */

const fmt = (s: number) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.max(0, s) % 60).padStart(2, '0')}`

/** A countdown that can be paused, and remembers how long you have written for. */
function useTimer() {
  const [left, setLeft] = useState(0)
  const [running, setRunning] = useState(false)
  const [used, setUsed] = useState(0)
  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => {
      setLeft((l) => l - 1)
      setUsed((u) => u + 1)
    }, 1000)
    return () => window.clearInterval(id)
  }, [running])
  return {
    left,
    running,
    used,
    start: (seconds: number) => {
      if (!used) setLeft(seconds)
      setRunning(true)
    },
    pause: () => setRunning(false),
    reset: () => {
      setRunning(false)
      setLeft(0)
      setUsed(0)
    },
  }
}


/* ---------------------------------- quizzes ---------------------------------- */

/** One question at a time; the answer and why appear once you choose. */
function Quiz({ topic }: { topic: Topic }) {
  // Shuffle each question's options, so the right answer isn't always in the same place.
  const items = useMemo(
    () =>
      QUIZZES[topic.id].map((q) => {
        const order = q.options.map((_, k) => k)
        for (let k = order.length - 1; k > 0; k--) {
          const j = Math.floor(Math.random() * (k + 1))
          ;[order[k], order[j]] = [order[j], order[k]]
        }
        return { ...q, options: order.map((k) => q.options[k]), answer: order.indexOf(q.answer) }
      }),
    [topic.id],
  )
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const done = i >= items.length
  const it = items[Math.min(i, items.length - 1)]

  function choose(k: number) {
    if (picked !== null) return
    setPicked(k)
    if (k === it.answer) setScore((s) => s + 1)
  }
  function next() {
    const last = i + 1 >= items.length
    if (last) saveQuizScore(topic.id, score, items.length)
    setPicked(null)
    setI(i + 1)
  }

  if (done)
    return (
      <div className="night-enter mx-auto flex w-full max-w-[640px] flex-col items-center gap-4 px-5 pb-16 pt-10 text-center">
        <span style={{ fontFamily: F.inscr, fontSize: 10.5, fontWeight: 600, letterSpacing: '.26em', color: C.gold }}>{topic.title.toUpperCase()}</span>
        <p className="m-0" style={{ fontFamily: F.display, fontSize: 56, lineHeight: 1, color: C.gold }}>
          {score}
          <span style={{ fontSize: 24, color: C.muted }}>/{items.length}</span>
        </p>
        <p className="m-0" style={{ fontFamily: F.read, fontSize: 17, color: C.body }}>
          {score === items.length ? 'Every one right. Now use it in an essay.' : score >= items.length - 1 ? 'Nearly all right. Check the one you missed, then try an essay.' : 'Read the explanations again, then have another go.'}
        </p>
        <div className="grid w-full grid-cols-1 gap-2.5 sm:grid-cols-2">
          <button type="button" onClick={() => { setI(0); setScore(0); setPicked(null) }} className="btn-bronze night-btn min-h-[48px] rounded border" style={{ borderColor: C.lineStrong, color: '#E9D5A6' }}>
            Try again
          </button>
          <Link to={`/app/academy/${questionsFor(topic.id)[0]?.id ?? ''}`} className="btn-gilt night-btn flex min-h-[48px] items-center justify-center rounded no-underline" style={{ background: C.gilt, color: C.night, fontWeight: 600 }}>
            Write an essay on this
          </Link>
        </div>
      </div>
    )

  return (
    <div className="night-enter mx-auto flex w-full max-w-[640px] flex-col gap-4 px-5 pb-16 pt-7">
      <span style={{ fontFamily: F.inscr, fontSize: 10.5, fontWeight: 600, letterSpacing: '.24em', color: C.gilt }}>
        QUESTION {i + 1} OF {items.length} · {score} RIGHT
      </span>
      <h2 className="m-0" style={{ fontFamily: F.display, fontWeight: 400, fontSize: 'clamp(22px, 5vw, 28px)', lineHeight: 1.25 }}>
        {it.q}
      </h2>
      <div className="flex flex-col gap-2" role="group" aria-label="Answers">
        {it.options.map((o, k) => {
          const right = picked !== null && k === it.answer
          const wrong = picked === k && k !== it.answer
          return (
            <button
              key={k}
              type="button"
              onClick={() => choose(k)}
              disabled={picked !== null}
              className="panel-stone night-btn min-h-[52px] rounded px-4 py-3 text-left"
              style={{
                border: `1px solid ${right ? '#7FC4A6' : wrong ? C.ember : C.line}`,
                background: right ? 'rgba(127,196,166,.12)' : wrong ? 'rgba(224,122,98,.1)' : undefined,
                color: C.ivory,
                fontFamily: F.read,
                fontSize: 16,
                lineHeight: 1.4,
              }}
            >
              {o}
              {right && <span style={{ color: '#7FC4A6' }}> ✓</span>}
            </button>
          )
        })}
      </div>
      {picked !== null && (
        <div className="night-enter flex flex-col gap-3">
          <p className="m-0 rounded p-3.5" style={{ background: 'rgba(194,161,94,.1)', border: `1px solid ${C.line}`, fontFamily: F.read, fontSize: 15.5, lineHeight: 1.55, color: C.body }}>
            <b style={{ color: picked === it.answer ? '#7FC4A6' : C.ember }}>{picked === it.answer ? 'Right. ' : 'Not quite. '}</b>
            {it.why}
          </p>
          <button type="button" onClick={next} className="btn-gilt night-btn min-h-[50px] rounded" style={{ background: C.gilt, color: C.night, fontWeight: 600, fontSize: 16 }}>
            {i + 1 >= items.length ? 'See your score' : 'Next question'}
          </button>
        </div>
      )}
    </div>
  )
}
