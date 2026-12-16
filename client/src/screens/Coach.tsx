import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { NightPage } from '../night/NightPage'
import { NIGHT as C, NIGHT_FONT as F } from '../night/theme'
import { FeedbackButton } from '../night/Feedback'
import { Thinking } from '../night/Thinking'
import { PAPERS, TOPICS, type Topic } from '../data/syllabus'
import { EXAM_QUESTIONS, questionsFor, type ExamQuestion } from '../data/examQuestions'
import { HABITS, PARAGRAPH_TASKS, nextParagraphTask, paragraphTasksFor, type ParagraphTask } from '../data/drills'
import { DEPTH } from '../data/depth'
import { philosopherById } from '../data/philosophers'
import * as api from '../lib/api'
import { studyTopicIds } from '../lib/review'
import { habitScores, loadCoachDraft, loadCoachLog, saveCoachDraft, saveCoachEntry } from '../lib/storage'

/**
 * The essay coach: short drills, one skill at a time. Read the question,
 * write a thesis, write a paragraph and rewrite it; then plan and write the
 * full essay in the Academy.
 */
export function Coach() {
  const { drill, id } = useParams()
  if (drill === 'question' || drill === 'thesis') {
    const q = EXAM_QUESTIONS.find((x) => x.id === id)
    if (q) return drill === 'question' ? <QuestionDrill question={q} /> : <ThesisDrill question={q} />
  }
  if (drill === 'paragraph') {
    const t = PARAGRAPH_TASKS.find((x) => x.id === id)
    if (t) return <ParagraphDrill task={t} />
  }
  return <Hub />
}

const topicOf = (id: string) => TOPICS.find((t) => t.id === id)!
const coachTopic = (t: Topic): api.CoachTopic => ({
  title: t.title,
  thinkers: t.thinkers.map((id) => philosopherById(id)?.name ?? id).concat(t.alsoNamed ?? []),
  debates: t.debates,
})

/** The next question to drill on a topic: the first not yet done, or the first. */
function nextQuestion(topic: string, drill: 'question' | 'thesis'): ExamQuestion | undefined {
  const qs = questionsFor(topic)
  const done = new Set(loadCoachLog().filter((e) => e.drill === drill).map((e) => e.ref))
  return qs.find((q) => !done.has(q.id)) ?? qs[0]
}

/* ------------------------------------- hub ------------------------------------- */

function Hub() {
  const study = useMemo(studyTopicIds, [])
  const [tid, setTid] = useState(() => {
    try {
      return sessionStorage.getItem('coach:topic') || study[0] || TOPICS[0].id
    } catch {
      return study[0] || TOPICS[0].id
    }
  })
  useEffect(() => {
    try {
      sessionStorage.setItem('coach:topic', tid)
    } catch {
      /* ignore */
    }
  }, [tid])
  const q1 = nextQuestion(tid, 'question')
  const q2 = nextQuestion(tid, 'thesis')
  const doneParas = new Set(loadCoachLog().filter((e) => e.drill === 'paragraph').map((e) => e.ref))
  const para = nextParagraphTask(tid, doneParas)
  const paraCount = paragraphTasksFor(tid).length
  const scores = habitScores()
  const log = loadCoachLog()

  return (
    <NightPage title="Practice" eyebrow="DRILLS, ESSAYS AND MOCK EXAMS" back="/app" backLabel="Back to the hill">
      <p className="m-0" style={{ fontFamily: F.read, fontSize: 16.5, lineHeight: 1.6, color: C.body }}>
        A* essays are built from a few habits practised until they’re automatic. Each drill takes minutes and trains one of them, with feedback straight away.
      </p>

      <label className="flex flex-col gap-1.5">
        <span style={{ color: C.muted, fontSize: 13 }}>Topic</span>
        <select value={tid} onChange={(e) => setTid(e.target.value)} className="min-h-[46px] rounded border px-3" style={{ background: C.panel, borderColor: C.lineStrong, color: C.ivory, fontSize: 16 }}>
          {PAPERS.map((p) => (
            <optgroup key={p.id} label={p.title}>
              {TOPICS.filter((t) => t.paper === p.id).map((t) => (
                <option key={t.id} value={t.id}>
                  Y{t.year} · {t.title}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>

      <div className="flex flex-col gap-2">
        {q1 && <Drill n={1} to={`/app/coach/question/${q1.id}`} title="Read the question" time="3 min" what="Pick out the key terms and what you’re really being asked to argue." done={log.filter((e) => e.drill === 'question' && e.topic === tid).length} />}
        {q2 && <Drill n={2} to={`/app/coach/thesis/${q2.id}`} title="Write a thesis" time="5 min" what="A two-sentence judgement that answers the question and that you could defend for 40 minutes." done={log.filter((e) => e.drill === 'thesis' && e.topic === tid).length} />}
        {para && <Drill n={3} to={`/app/coach/paragraph/${para.id}`} title="Write a paragraph, then rewrite it" time="8 + 5 min" what={`One evaluative paragraph, coached on six A* habits; then rewrite it and see what improved. ${paraCount} tasks on this topic${para.deck ? ', including one for each key debate with a top-band model paragraph' : ''}. Next: ${para.task}`} done={log.filter((e) => e.drill === 'paragraph' && e.topic === tid).length} />}
        {q2 && <Drill n={4} to={`/app/academy/${q2.id}?mode=plan`} title="Plan an essay" time="7 min" what="Thesis, three steps of argument, the best objection, the conclusion. Marked to the level it would reach." />}
        {q2 && <Drill n={5} to={`/app/academy/${q2.id}`} title="Write the full essay" time="40 min" what="Timed, marked to OCR’s levels for AO1 and AO2." />}
        <Drill n={6} to={`/app/defend/${tid}`} title="Defend your judgement" time="10 min" what="Three thinkers object to your judgement; answer each in writing, as in an evaluation paragraph." />
        <Drill n={7} to="/app/mock" title="Sit a mock paper" time="2 hours" what="Four unseen questions, answer three, under exam conditions. Marked out of 120." />
        <Link to="/app/academy" className="night-btn self-center rounded-full border px-4 py-2 no-underline" style={{ borderColor: C.line, color: C.body, fontSize: 14 }}>
          Browse every 40-mark question →
        </Link>
      </div>

      <section className="panel-stone flex flex-col gap-2.5 rounded border p-4" style={{ background: 'rgba(17,20,26,.86)', borderColor: C.line }}>
        <h2 className="m-0" style={{ fontFamily: F.inscr, fontSize: 10.5, fontWeight: 600, letterSpacing: '.24em', color: C.gilt }}>
          YOUR HABITS
        </h2>
        {scores ? (
          <>
            {HABITS.map((h) => {
              const v = scores[h.id] ?? 0
              return (
                <div key={h.id} className="flex flex-col gap-1">
                  <div className="flex justify-between gap-2" style={{ fontSize: 14.5 }}>
                    <span>{h.name}</span>
                    <span style={{ color: C.muted, fontSize: 13 }}>{v >= 1.5 ? 'strong' : v >= 0.8 ? 'developing' : 'work on this'}</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full" style={{ background: 'rgba(194,161,94,.14)' }}>
                    <div className="h-full" style={{ width: `${(v / 2) * 100}%`, background: v >= 1.5 ? C.sage : v >= 0.8 ? C.gilt : C.ember }} />
                  </div>
                </div>
              )
            })}
            <p className="m-0" style={{ color: C.muted, fontSize: 13 }}>From your last {Math.min(10, log.filter((e) => e.drill === 'paragraph').length)} coached paragraphs.</p>
          </>
        ) : (
          <p className="m-0" style={{ color: C.body, fontSize: 15 }}>After your first paragraph drill, this shows which of the six A* habits are strong and which need work.</p>
        )}
      </section>
      <p className="m-0" style={{ color: C.muted, fontSize: 13, lineHeight: 1.5 }}>
        The coach is AI and can be wrong. Treat its feedback as a second opinion; your teacher’s judgement comes first.
      </p>
    </NightPage>
  )
}

function Drill({ n, to, title, time, what, done }: { n: number; to: string; title: string; time: string; what: string; done?: number }) {
  return (
    <Link to={to} className="night-btn flex gap-3 rounded border p-3.5 no-underline" style={{ borderColor: C.line, background: 'rgba(17,20,26,.8)', color: C.ivory }}>
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border" style={{ borderColor: C.lineStrong, color: C.gold, fontFamily: F.display }}>
        {n}
      </span>
      <span className="flex flex-col gap-0.5">
        <span style={{ fontFamily: F.display, fontSize: 18 }}>
          {title} <span style={{ fontFamily: F.ui, color: C.muted, fontSize: 13 }}>· {time}</span>
        </span>
        <span style={{ color: C.body, fontSize: 14.5, lineHeight: 1.45 }}>{what}</span>
        {!!done && <span style={{ color: C.sage, fontSize: 12.5 }}>Done {done} time{done === 1 ? '' : 's'} on this topic</span>}
      </span>
    </Link>
  )
}

/* -------------------------------- shared pieces -------------------------------- */

function Prompt({ eyebrow, children }: { eyebrow: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2 rounded border p-4" style={{ borderColor: C.lineStrong, background: 'rgba(194,161,94,.07)' }}>
      <span style={{ fontFamily: F.inscr, fontSize: 10, fontWeight: 600, letterSpacing: '.22em', color: C.gilt }}>{eyebrow}</span>
      <p className="m-0" style={{ fontFamily: F.display, fontSize: 20, lineHeight: 1.3 }}>{children}</p>
    </div>
  )
}

function Box({ id, label, value, onChange, rows, placeholder, disabled }: { id: string; label: string; value: string; onChange: (v: string) => void; rows: number; placeholder?: string; disabled?: boolean }) {
  return (
    <label htmlFor={id} className="flex flex-col gap-1.5">
      <span style={{ color: C.ivory, fontSize: 15, fontWeight: 600 }}>{label}</span>
      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        disabled={disabled}
        placeholder={placeholder}
        className="rounded border p-3"
        style={{ background: C.night, borderColor: C.line, color: C.ivory, fontFamily: F.read, fontSize: 16, lineHeight: 1.6, resize: 'vertical', opacity: disabled ? 0.7 : 1 }}
      />
    </label>
  )
}

function Submit({ busy, disabled, onClick, children }: { busy: boolean; disabled?: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" onClick={onClick} disabled={busy || disabled} className="btn-gilt night-btn min-h-[52px] rounded" style={{ background: C.gilt, color: C.night, fontWeight: 600, opacity: busy || disabled ? 0.55 : 1 }}>
      {busy ? 'The coach is reading…' : children}
    </button>
  )
}

function Panel({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="panel-stone night-enter flex flex-col gap-3 rounded border p-4" style={{ background: 'rgba(17,20,26,.9)', borderColor: C.lineStrong }}>
      <h2 className="m-0" style={{ fontFamily: F.inscr, fontSize: 10.5, fontWeight: 600, letterSpacing: '.24em', color: C.gilt }}>
        {label}
      </h2>
      {children}
    </section>
  )
}

function Line({ label, children }: { label: string; children: ReactNode }) {
  if (!children) return null
  return (
    <p className="m-0" style={{ fontFamily: F.read, fontSize: 15.5, lineHeight: 1.6, color: C.body }}>
      <b style={{ fontFamily: F.ui, color: C.ivory }}>{label}</b> {children}
    </p>
  )
}

function Next({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="night-btn flex min-h-[48px] items-center justify-center rounded border px-4 text-center no-underline" style={{ borderColor: C.lineStrong, color: C.gold, fontWeight: 600 }}>
      {children} →
    </Link>
  )
}

function useScrollTo(dep: unknown) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (dep) window.setTimeout(() => ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80)
  }, [dep])
  return ref
}

/* ------------------------------- read the question ------------------------------- */

function QuestionDrill({ question }: { question: ExamQuestion }) {
  const topic = topicOf(question.topic)
  const key = `question:${question.id}`
  const [terms, setTerms] = useState(() => loadCoachDraft(`${key}:terms`))
  const [demand, setDemand] = useState(() => loadCoachDraft(`${key}:demand`))
  const [fb, setFb] = useState<Partial<api.QuestionFeedback> | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const ref = useScrollTo(busy)
  useEffect(() => saveCoachDraft(`${key}:terms`, terms), [key, terms])
  useEffect(() => saveCoachDraft(`${key}:demand`, demand), [key, demand])

  async function send() {
    setBusy(true)
    setError(null)
    setFb({})
    try {
      const r = await api.coachQuestion({ question: question.text, keyTerms: terms, demand, topic: coachTopic(topic) }, setFb)
      setFb(r)
      saveCoachEntry({ drill: 'question', ref: question.id, topic: topic.id, at: Date.now(), rating: r.rating })
    } catch (e) {
      setFb(null)
      setError((e as Error).message || 'The coach couldn’t read that just now.')
    } finally {
      setBusy(false)
    }
  }

  const other = questionsFor(topic.id).find((q) => q.id !== question.id)
  return (
    <NightPage tabs={false} title="Read the question" eyebrow={`DRILL 1 · ${topic.title.toUpperCase()}`} back="/app/coach" backLabel="Back to Practice">
      <Prompt eyebrow="40 MARKS">{question.text}</Prompt>
      <p className="m-0" style={{ color: C.muted, fontSize: 14.5, lineHeight: 1.5 }}>
        Before writing a word, the best students read the question twice: once for the topic, once for exactly what it asks. Look for qualifiers such as “only”, “fully”, “best” or “more than”.
      </p>
      <Box id="terms" label="Key terms you must define or unpack" value={terms} onChange={setTerms} rows={3} placeholder="e.g. the words in the question that need defining…" />
      <Box id="demand" label="What is it really asking you to argue?" value={demand} onChange={setDemand} rows={3} placeholder="In your own words: the claim you must judge…" />
      <Submit busy={busy} disabled={terms.trim().length + demand.trim().length < 15} onClick={send}>
        Check my reading
      </Submit>
      {error && <p className="m-0" style={{ color: C.ember }}>{error}</p>}
      <div ref={ref} />
      {busy && !fb?.demand && <Thinking text="The coach is reading" eta={8} />}
      {fb && (fb.rating || fb.demand) && (
        <Panel label={fb.rating ? `YOUR READING: ${fb.rating.toUpperCase()}` : 'YOUR READING'}>
          <Line label="Key terms:">{fb.keyTerms}</Line>
          <Line label="The demand:">{fb.demand}</Line>
          <Line label="The trap:">{fb.trap}</Line>
          <Line label="So, in your introduction:">{fb.tip}</Line>
        </Panel>
      )}
      {fb?.tip && !busy && (
        <div className="flex flex-col gap-2">
          <Next to={`/app/coach/thesis/${question.id}`}>Now write a thesis for this question</Next>
          {other && <Next to={`/app/coach/question/${other.id}`}>Read another question</Next>}
        </div>
      )}
    </NightPage>
  )
}

/* ------------------------------------ thesis ------------------------------------ */

const CHECKS: { id: keyof api.ThesisFeedback['checks']; name: string }[] = [
  { id: 'answers', name: 'Answers the exact question' },
  { id: 'position', name: 'Takes a clear position' },
  { id: 'reason', name: 'Gives the main reason' },
  { id: 'precise', name: 'Precise, using the key terms' },
]

function ThesisDrill({ question }: { question: ExamQuestion }) {
  const topic = topicOf(question.topic)
  const key = `thesis:${question.id}`
  const [text, setText] = useState(() => loadCoachDraft(key))
  const [fb, setFb] = useState<Partial<api.ThesisFeedback> | null>(null)
  const [tries, setTries] = useState(0)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const ref = useScrollTo(busy)
  useEffect(() => saveCoachDraft(key, text), [key, text])

  async function send() {
    setBusy(true)
    setError(null)
    setFb({})
    try {
      const r = await api.coachThesis({ question: question.text, thesis: text, topic: coachTopic(topic) }, setFb)
      setFb(r)
      setTries((n) => n + 1)
      const passed = Object.values(r.checks).filter(Boolean).length
      saveCoachEntry({ drill: 'thesis', ref: question.id, topic: topic.id, at: Date.now(), rating: `${passed}/4`, rewrite: tries > 0 })
    } catch (e) {
      setFb(null)
      setError((e as Error).message || 'The coach couldn’t read that just now.')
    } finally {
      setBusy(false)
    }
  }

  const para = paragraphTasksFor(topic.id)[0]
  const allPassed = fb?.checks && Object.values(fb.checks).every(Boolean)
  return (
    <NightPage tabs={false} title="Write a thesis" eyebrow={`DRILL 2 · ${topic.title.toUpperCase()}`} back="/app/coach" backLabel="Back to Practice">
      <Prompt eyebrow="40 MARKS">{question.text}</Prompt>
      <p className="m-0" style={{ color: C.muted, fontSize: 14.5, lineHeight: 1.5 }}>
        Two sentences: your judgement, and the main reason for it. An A* essay states this at the start and defends it all the way through. Not “there are arguments on both sides”.
      </p>
      <Box id="thesis" label={tries ? 'Your thesis (rewrite it using the feedback)' : 'Your thesis'} value={text} onChange={setText} rows={4} placeholder="This essay will argue that…" />
      <Submit busy={busy} disabled={text.trim().length < 25} onClick={send}>
        {tries ? 'Check my rewrite' : 'Check my thesis'}
      </Submit>
      {error && <p className="m-0" style={{ color: C.ember }}>{error}</p>}
      <div ref={ref} />
      {busy && !fb?.checks && <Thinking text="The coach is reading" eta={8} />}
      {fb?.checks && (
        <Panel label={allPassed ? 'A STRONG THESIS' : 'FOUR CHECKS'}>
          <ul className="m-0 flex flex-col gap-2.5 p-0" style={{ listStyle: 'none' }}>
            {CHECKS.map((c) => {
              const ok = fb.checks?.[c.id]
              return (
                <li key={c.id} className="flex gap-2.5">
                  <span aria-hidden style={{ color: ok ? C.sage : C.ember, fontWeight: 700, width: 16 }}>{ok ? '✓' : '✗'}</span>
                  <span className="flex flex-col">
                    <span style={{ color: C.ivory, fontSize: 15, fontWeight: 600 }}>
                      {c.name}
                      <span className="sr-only">{ok ? ': yes' : ': not yet'}</span>
                    </span>
                    {fb.comments?.[c.id] && <span style={{ fontFamily: F.read, color: C.body, fontSize: 15, lineHeight: 1.55 }}>{fb.comments[c.id]}</span>}
                  </span>
                </li>
              )
            })}
          </ul>
          <Line label="Overall:">{fb.verdict}</Line>
          <Line label="Change this:">{fb.tip}</Line>
        </Panel>
      )}
      {fb?.tip && !busy && (
        <div className="flex flex-col gap-2">
          {!allPassed && (
            <p className="m-0 text-center" style={{ color: C.muted, fontSize: 14 }}>
              Edit your thesis above and check it again.
            </p>
          )}
          {para && <Next to={`/app/coach/paragraph/${para.id}`}>Now write a paragraph on this topic</Next>}
          <Next to={`/app/academy/${question.id}?mode=plan`}>Plan the full essay</Next>
        </div>
      )}
    </NightPage>
  )
}

/* ---------------------------------- paragraph ---------------------------------- */

const RATING_STYLE: Record<api.HabitRating, { color: string; word: string }> = {
  shown: { color: C.sage, word: 'Shown' },
  partly: { color: C.gold, word: 'Partly' },
  missing: { color: C.ember, word: 'Missing' },
}

function ParagraphDrill({ task }: { task: ParagraphTask }) {
  const navigate = useNavigate()
  const topic = topicOf(task.topic)
  const key = `paragraph:${task.id}`
  const [first, setFirst] = useState(() => loadCoachDraft(`${key}:1`))
  const [second, setSecond] = useState(() => loadCoachDraft(`${key}:2`))
  const [stage, setStage] = useState<'write' | 'rewrite'>('write')
  const [fb1, setFb1] = useState<Partial<api.ParagraphFeedback> | null>(null)
  const [fb2, setFb2] = useState<Partial<api.ParagraphFeedback> | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showModels, setShowModels] = useState(false)
  const [startedAt, setStartedAt] = useState<number | null>(null)
  const ref = useScrollTo(busy)
  useEffect(() => saveCoachDraft(`${key}:1`, first), [key, first])
  useEffect(() => saveCoachDraft(`${key}:2`, second), [key, second])

  const words = (s: string) => (s.trim() ? s.trim().split(/\s+/).length : 0)
  const rewriting = stage === 'rewrite'
  const current = rewriting ? second : first

  async function send() {
    setBusy(true)
    setError(null)
    const set = rewriting ? setFb2 : setFb1
    set({})
    try {
      const r = await api.coachParagraph({ task: task.task, paragraph: current, previous: rewriting ? first : undefined, topic: coachTopic(topic) }, set)
      set(r)
      saveCoachEntry({
        drill: 'paragraph',
        ref: task.id,
        topic: topic.id,
        at: Date.now(),
        levelLike: r.levelLike,
        habits: Object.fromEntries(Object.entries(r.habits).map(([h, v]) => [h, v.rating])),
        rewrite: rewriting,
      })
    } catch (e) {
      set(null)
      setError((e as Error).message || 'The coach couldn’t read that just now.')
    } finally {
      setBusy(false)
    }
  }

  function startRewrite() {
    setStage('rewrite')
    if (!second.trim()) setSecond(first)
    window.setTimeout(() => document.getElementById('para-2')?.focus(), 50)
  }

  const fb = rewriting ? fb2 : fb1
  const done = !busy && !!fb?.oneChange
  const others = paragraphTasksFor(task.topic).filter((t) => t.id !== task.id)
  const doneIds = new Set(loadCoachLog().filter((e) => e.drill === 'paragraph').map((e) => e.ref))
  const nextTask = others.find((t) => !doneIds.has(t.id)) ?? others[0]
  return (
    <NightPage tabs={false} title="Write a paragraph" eyebrow={`DRILL 3 · ${topic.title.toUpperCase()}`} back="/app/coach" backLabel="Back to Practice">
      <Prompt eyebrow="THE TASK">{task.task}</Prompt>
      <p className="m-0" style={{ color: C.body, fontSize: 15, lineHeight: 1.55 }}>
        <b style={{ color: C.ivory }}>What a strong paragraph does here:</b> {task.hint}
      </p>
      <Timer startedAt={startedAt} onStart={() => setStartedAt(Date.now())} minutes={8} />

      {!rewriting ? (
        <Box id="para-1" label={`Your paragraph · ${words(first)} words`} value={first} onChange={setFirst} rows={10} placeholder="Open with your claim, not a description…" />
      ) : (
        <>
          <details>
            <summary style={{ color: C.muted, cursor: 'pointer', fontSize: 14 }}>Your first version</summary>
            <p className="mt-2" style={{ fontFamily: F.read, color: C.muted, fontSize: 15, lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>{first}</p>
          </details>
          <Box id="para-2" label={`Your rewrite · ${words(second)} words`} value={second} onChange={setSecond} rows={10} />
        </>
      )}
      <Submit busy={busy} disabled={words(current) < 40} onClick={send}>
        {rewriting ? 'Coach my rewrite' : words(first) < 40 ? `Write at least 40 words (${words(first)} so far)` : 'Coach my paragraph'}
      </Submit>
      {error && <p className="m-0" style={{ color: C.ember }}>{error}</p>}
      <div ref={ref} />
      {busy && !fb?.habits && <Thinking text="The coach is reading your paragraph" eta={15} />}

      {fb1 && fb1.habits && <Feedback fb={fb1} title="FEEDBACK ON YOUR PARAGRAPH" />}
      {fb2 && fb2.habits && <Feedback fb={fb2} before={fb1 ?? undefined} title="FEEDBACK ON YOUR REWRITE" />}

      {done && !rewriting && (
        <button type="button" onClick={startRewrite} className="btn-gilt night-btn min-h-[52px] rounded" style={{ background: C.gilt, color: C.night, fontWeight: 600 }}>
          Rewrite it using the feedback
        </button>
      )}

      {fb1?.oneChange && !busy && (
        <>
          {!showModels ? (
            <button type="button" onClick={() => setShowModels(true)} className="night-btn min-h-[48px] rounded border" style={{ borderColor: C.lineStrong, color: C.gold, fontWeight: 600 }}>
              {task.level6 ? 'Compare with model paragraphs' : 'Compare with lines an A* answer could take'}
            </button>
          ) : task.level6 ? (
            <Models task={task} />
          ) : (
            <Lines topic={task.topic} />
          )}
        </>
      )}

      {fb1?.oneChange && !busy && task.deck && (
        <Next to={`/app/cards/${task.topic}/${task.deck}`}>Lock it in: flashcards for this debate</Next>
      )}

      {done && rewriting && (
        <div className="flex flex-col gap-2">
          {nextTask && <Next to={`/app/coach/paragraph/${nextTask.id}`}>Another paragraph on this topic</Next>}
          <Next to="/app/coach">Back to Practice</Next>
          <button type="button" onClick={() => navigate('/app')} className="night-btn underline" style={{ color: C.muted, background: 'none' }}>
            Done for today
          </button>
        </div>
      )}
      <div className="flex justify-center">
        <FeedbackButton quiet refId={task.id} kind="coach" label="Report a problem with this drill" />
      </div>
    </NightPage>
  )
}

function Feedback({ fb, before, title }: { fb: Partial<api.ParagraphFeedback>; before?: Partial<api.ParagraphFeedback>; title: string }) {
  return (
    <Panel label={title}>
      {fb.levelLike && (
        <p className="m-0" style={{ fontFamily: F.display, fontSize: 22, lineHeight: 1.25 }}>
          Reads like a Level {fb.levelLike} paragraph
          {before?.levelLike && before.levelLike !== fb.levelLike ? <span style={{ color: fb.levelLike > before.levelLike ? C.sage : C.ember }}> (was Level {before.levelLike})</span> : null}
        </p>
      )}
      <ul className="m-0 flex flex-col gap-2 p-0" style={{ listStyle: 'none' }}>
        {HABITS.map((h) => {
          const v = fb.habits?.[h.id]
          if (!v?.rating) return null
          const s = RATING_STYLE[v.rating]
          const was = before?.habits?.[h.id]?.rating
          return (
            <li key={h.id} className="flex flex-col gap-0.5 border-b pb-2" style={{ borderColor: C.line }}>
              <span className="flex items-baseline justify-between gap-2">
                <span style={{ color: C.ivory, fontSize: 15, fontWeight: 600 }}>{h.name}</span>
                <span style={{ color: s.color, fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap' }}>
                  {was && was !== v.rating ? `${RATING_STYLE[was].word} → ` : ''}
                  {s.word}
                </span>
              </span>
              {v.comment && <span style={{ fontFamily: F.read, color: C.body, fontSize: 14.5, lineHeight: 1.55 }}>{v.comment}</span>}
            </li>
          )
        })}
      </ul>
      {fb.progress && (fb.progress.improved?.length || fb.progress.still?.length) ? (
        <>
          {!!fb.progress.improved?.length && <Bullets label="What improved" items={fb.progress.improved} color={C.sage} />}
          {!!fb.progress.still?.length && <Bullets label="Still to work on" items={fb.progress.still} color={C.gold} />}
        </>
      ) : null}
      <Line label="Best thing:">{fb.strength}</Line>
      <Line label="The one change that would lift it most:">{fb.oneChange}</Line>
    </Panel>
  )
}

function Bullets({ label, items, color }: { label: string; items: string[]; color: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span style={{ color, fontSize: 14, fontWeight: 600 }}>{label}</span>
      <ul className="m-0 flex flex-col gap-1 pl-5" style={{ fontFamily: F.read, color: C.body, fontSize: 15, lineHeight: 1.5 }}>
        {items.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
    </div>
  )
}

function Models({ task }: { task: ParagraphTask }) {
  return (
    <section className="night-enter flex flex-col gap-3">
      <ModelCard label="A TYPICAL PARAGRAPH (AROUND LEVEL 3 TO 4)" text={task.level4 ?? ''} tone={C.muted} />
      <ModelCard label="A TOP-BAND PARAGRAPH (LEVEL 6)" text={task.level6 ?? ''} tone={C.gold} />
      <div className="flex flex-col gap-1.5 rounded border p-4" style={{ borderColor: C.line }}>
        <span style={{ fontFamily: F.inscr, fontSize: 10, fontWeight: 600, letterSpacing: '.22em', color: C.gilt }}>WHY THE TOP-BAND ONE IS BETTER</span>
        <ul className="m-0 flex flex-col gap-1 pl-5" style={{ fontFamily: F.read, color: C.body, fontSize: 15, lineHeight: 1.55 }}>
          {(task.difference ?? []).map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </div>
      <p className="m-0" style={{ color: C.muted, fontSize: 13, lineHeight: 1.5 }}>
        Models show what each level looks like; they are not the only right answer. Don’t learn them by heart: examiners reward your own argument.
      </p>
    </section>
  )
}

function ModelCard({ label, text, tone }: { label: string; text: string; tone: string }) {
  return (
    <div className="flex flex-col gap-2 rounded border p-4" style={{ borderColor: C.line, background: 'rgba(17,20,26,.85)' }}>
      <span style={{ fontFamily: F.inscr, fontSize: 10, fontWeight: 600, letterSpacing: '.22em', color: tone }}>{label}</span>
      <p className="m-0" style={{ fontFamily: F.read, color: C.body, fontSize: 15.5, lineHeight: 1.65 }}>{text}</p>
    </div>
  )
}

/** An optional countdown: exam timing without pressure to use it. */
function Timer({ startedAt, onStart, minutes }: { startedAt: number | null; onStart: () => void; minutes: number }) {
  const [, tick] = useState(0)
  useEffect(() => {
    if (!startedAt) return
    const t = window.setInterval(() => tick((n) => n + 1), 1000)
    return () => window.clearInterval(t)
  }, [startedAt])
  if (!startedAt)
    return (
      <button type="button" onClick={onStart} className="night-btn self-start rounded-full border px-3 py-1.5" style={{ borderColor: C.line, color: C.body, fontSize: 13.5 }}>
        Start an {minutes}-minute timer (optional)
      </button>
    )
  const left = Math.max(0, minutes * 60 - Math.floor((Date.now() - startedAt) / 1000))
  const mm = Math.floor(left / 60)
  const ss = String(left % 60).padStart(2, '0')
  return (
    <span role="timer" aria-live="off" className="self-start rounded-full border px-3 py-1.5" style={{ borderColor: left ? C.lineStrong : C.ember, color: left ? C.gold : C.ember, fontSize: 14, fontVariantNumeric: 'tabular-nums' }}>
      {left ? `${mm}:${ss} left` : 'Time’s up: finish your sentence'}
    </span>
  )
}

/** For drills without model paragraphs: the A* lines for the topic, to compare against. */
function Lines({ topic }: { topic: string }) {
  const d = DEPTH[topic]
  if (!d) return null
  return (
    <section className="night-enter flex flex-col gap-2">
      <span style={{ fontFamily: F.inscr, fontSize: 10, fontWeight: 600, letterSpacing: '.22em', color: C.gilt }}>LINES A TOP-BAND ANSWER COULD TAKE</span>
      {d.lines.map((l) => (
        <div key={l.thesis} className="flex flex-col gap-1 rounded border p-3" style={{ borderColor: C.line, background: 'rgba(17,20,26,.85)' }}>
          <span style={{ fontFamily: F.display, fontSize: 16.5, lineHeight: 1.3, color: C.ivory }}>{l.thesis}</span>
          <span style={{ fontFamily: F.read, color: C.body, fontSize: 14.5, lineHeight: 1.5 }}>
            <b style={{ fontFamily: F.ui, color: C.sage }}>Evidence:</b> {l.evidence}
          </span>
          <span style={{ fontFamily: F.read, color: C.body, fontSize: 14.5, lineHeight: 1.5 }}>
            <b style={{ fontFamily: F.ui, color: C.gold }}>Must answer:</b> {l.mustAnswer}
          </span>
        </div>
      ))}
      <p className="m-0" style={{ color: C.muted, fontSize: 13, lineHeight: 1.5 }}>
        Did your paragraph take one of these lines, or another? Did it answer the strongest objection?
      </p>
    </section>
  )
}
