import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { NightPage } from '../night/NightPage'
import { NIGHT as C, NIGHT_FONT as F } from '../night/theme'
import { PAPERS, TOPICS, type PaperId } from '../data/syllabus'
import { EXAM_QUESTIONS, type ExamQuestion } from '../data/examQuestions'
import { philosopherById } from '../data/philosophers'
import * as api from '../lib/api'
import { indicativeFor } from '../data/depth'
import { studyTopicIds } from '../lib/review'
import { levelForTotal, loadMockInProgress, loadMockResults, saveAttempt, saveMockInProgress, saveMockResult, type MockInProgress, type MockResult } from '../lib/storage'

/**
 * Mock exams: a full OCR paper under exam conditions. Four unseen questions,
 * answer three, two hours, then each essay is marked to OCR's levels.
 */
const MINUTES = 120
const qById = (id: string) => EXAM_QUESTIONS.find((q) => q.id === id)!
const topicOf = (q: ExamQuestion) => TOPICS.find((t) => t.id === q.topic)!
const words = (s: string) => (s.trim() ? s.trim().split(/\s+/).length : 0)

export function Mock() {
  const [mock, setMock] = useState<MockInProgress | null>(loadMockInProgress)
  const [result, setResult] = useState<MockResult | null>(null)
  const [marks, setMarks] = useState<Record<string, api.Marking>>({})

  if (result) return <Results result={result} marks={marks} onAgain={() => setResult(null)} />
  if (mock)
    return (
      <Paper
        mock={mock}
        onChange={(m) => {
          setMock(m)
          saveMockInProgress(m)
        }}
        onAbandon={() => {
          saveMockInProgress(null)
          setMock(null)
        }}
        onMarked={(r, m) => {
          saveMockInProgress(null)
          setMock(null)
          setMarks(m)
          setResult(r)
        }}
      />
    )
  return (
    <Setup
      onStart={(paper) => {
        const m = newMock(paper)
        if (!m) return
        saveMockInProgress(m)
        setMock(m)
      }}
    />
  )
}

/** Four questions from different topics on the paper, from the topics you study where possible. */
function newMock(paper: PaperId): MockInProgress | null {
  const study = studyTopicIds()
  const onPaper = TOPICS.filter((t) => t.paper === paper)
  const preferred = onPaper.filter((t) => study.includes(t.id))
  const pool = (preferred.length >= 4 ? preferred : onPaper).map((t) => t.id)
  const shuffled = [...pool].sort(() => Math.random() - 0.5)
  const questions: string[] = []
  for (const tid of shuffled) {
    const qs = EXAM_QUESTIONS.filter((q) => q.topic === tid)
    if (!qs.length) continue
    questions.push(qs[Math.floor(Math.random() * qs.length)].id)
    if (questions.length === 4) break
  }
  if (questions.length < 3) return null
  return { paper, startedAt: Date.now(), questions, answers: {} }
}

/* ----------------------------------- setup ----------------------------------- */

function Setup({ onStart }: { onStart: (p: PaperId) => void }) {
  const [paper, setPaper] = useState<PaperId>('philosophy')
  const past = loadMockResults().slice().reverse()
  return (
    <NightPage title="Mock exam" eyebrow="EXAM CONDITIONS" back="/app" backLabel="Back to the hill">
      <p className="m-0" style={{ fontFamily: F.read, fontSize: 16.5, lineHeight: 1.6, color: C.body }}>
        A full paper, as in the exam: four questions you haven’t seen, answer <b style={{ color: C.ivory }}>three</b> in <b style={{ color: C.ivory }}>two hours</b>. No notes. Each essay is then marked to OCR’s levels, out of 120 in all.
      </p>
      <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
        <legend className="mb-2 p-0" style={{ color: C.muted, fontSize: 13 }}>
          Which paper?
        </legend>
        {PAPERS.map((p) => (
          <label key={p.id} className="night-btn flex min-h-[52px] cursor-pointer items-center gap-3 rounded border px-3" style={{ borderColor: paper === p.id ? C.gilt : C.line, background: paper === p.id ? 'rgba(194,161,94,.12)' : 'transparent' }}>
            <input type="radio" name="paper" checked={paper === p.id} onChange={() => setPaper(p.id)} style={{ accentColor: C.gilt }} />
            <span className="flex flex-col">
              <span style={{ color: C.ivory }}>{p.title}</span>
              <span style={{ color: C.muted, fontSize: 13 }}>Paper {p.code}</span>
            </span>
          </label>
        ))}
      </fieldset>
      <p className="m-0" style={{ color: C.muted, fontSize: 14, lineHeight: 1.5 }}>
        Questions come from the topics you study. Your answers are saved as you type, so you can close the app and come back; the clock keeps running, as it would in the exam hall.
      </p>
      <button type="button" onClick={() => onStart(paper)} className="btn-gilt night-btn min-h-[54px] rounded" style={{ background: C.gilt, color: C.night, fontWeight: 600, fontSize: 17 }}>
        Turn over the paper
      </button>
      {past.length > 0 && (
        <section className="flex flex-col gap-2 pt-2">
          <h2 className="m-0" style={{ fontFamily: F.inscr, fontSize: 10.5, fontWeight: 600, letterSpacing: '.24em', color: C.gilt }}>
            YOUR MOCKS
          </h2>
          {past.map((r) => (
            <div key={r.at} className="flex items-baseline justify-between gap-3 rounded border px-3 py-2" style={{ borderColor: C.line }}>
              <span style={{ fontSize: 14.5 }}>
                {PAPERS.find((p) => p.id === r.paper)?.title}
                <span style={{ color: C.muted, fontSize: 12.5 }}> · {new Date(r.at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span>
              </span>
              <span style={{ color: C.gold, fontVariantNumeric: 'tabular-nums' }}>{r.total}/120</span>
            </div>
          ))}
        </section>
      )}
    </NightPage>
  )
}

/* ----------------------------------- paper ----------------------------------- */

function Paper({ mock, onChange, onAbandon, onMarked }: { mock: MockInProgress; onChange: (m: MockInProgress) => void; onAbandon: () => void; onMarked: (r: MockResult, marks: Record<string, api.Marking>) => void }) {
  const [open, setOpen] = useState<string | null>(null)
  const [, tick] = useState(0)
  const [phase, setPhase] = useState<'writing' | 'confirm' | 'marking'>('writing')
  const [progress, setProgress] = useState<string>('')
  const [error, setError] = useState<string | null>(null)
  useEffect(() => {
    const t = window.setInterval(() => tick((n) => n + 1), 1000)
    return () => window.clearInterval(t)
  }, [])
  const elapsed = Math.floor((Date.now() - mock.startedAt) / 1000)
  const left = Math.max(0, MINUTES * 60 - elapsed)
  const answered = mock.questions.filter((id) => words(mock.answers[id] ?? '') >= 30)
  const paper = PAPERS.find((p) => p.id === mock.paper)!

  async function mark() {
    setPhase('marking')
    setError(null)
    const chosen = answered.slice(0, 3)
    const marks: Record<string, api.Marking> = {}
    try {
      for (const [i, id] of chosen.entries()) {
        setProgress(`Marking essay ${i + 1} of ${chosen.length}…`)
        const q = qById(id)
        const t = topicOf(q)
        const m = await api.markEssay({
          question: q.text,
          answer: mock.answers[id],
          mode: 'essay',
          topic: { title: t.title, summary: t.summary, debates: t.debates, thinkers: t.thinkers.map((x) => philosopherById(x)?.name ?? x).concat(t.alsoNamed ?? []), paper: `${paper.code} ${paper.title}`, year: t.year, indicative: indicativeFor(t.id) },
        })
        marks[id] = m
        saveAttempt({ questionId: id, mode: 'essay', answer: mock.answers[id], seconds: Math.min(elapsed, MINUTES * 60), marking: m, at: Date.now() })
      }
      const result: MockResult = {
        paper: mock.paper,
        at: Date.now(),
        minutes: Math.round(Math.min(elapsed, MINUTES * 60) / 60),
        essays: chosen.map((id) => ({ questionId: id, total: marks[id].total, ao1: marks[id].ao1.mark, ao2: marks[id].ao2.mark, level1: marks[id].ao1.level, level2: marks[id].ao2.level })),
        total: chosen.reduce((n, id) => n + marks[id].total, 0),
      }
      saveMockResult(result)
      onMarked(result, marks)
    } catch (e) {
      setPhase('confirm')
      setError(`${(e as Error).message || 'Marking failed.'} Your answers are saved; try again in a moment.`)
    }
  }

  if (phase === 'marking')
    return (
      <NightPage tabs={false} title="Mock exam" eyebrow="MARKING">
        <div className="flex flex-col items-center gap-3 pt-10 text-center">
          <p className="m-0" style={{ fontFamily: F.display, fontSize: 26 }}>Pens down.</p>
          <p className="m-0" style={{ color: C.body }}>{progress}</p>
          <p className="m-0" style={{ color: C.muted, fontSize: 14 }}>Each essay takes about half a minute to mark.</p>
        </div>
      </NightPage>
    )

  const q = open ? qById(open) : null
  return (
    <NightPage tabs={false} title={q ? `Question ${mock.questions.indexOf(q.id) + 1}` : `Paper ${paper.code}`} eyebrow={paper.title.toUpperCase()} back="/app" backLabel="Leave the paper (your answers are saved)">
      <div className="sticky top-0 z-[2] -mx-5 flex items-center justify-between gap-3 border-b px-5 py-2" style={{ background: 'rgba(11,13,17,.94)', borderColor: C.line }}>
        <span role="timer" style={{ color: left < 600 ? C.ember : C.gold, fontVariantNumeric: 'tabular-nums', fontWeight: 600 }}>
          {left ? `${Math.floor(left / 3600)}:${String(Math.floor((left % 3600) / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')} left` : 'Time is up'}
        </span>
        <span style={{ color: C.muted, fontSize: 13.5 }}>{answered.length} of 3 answered</span>
      </div>

      {q ? (
        <>
          <div className="flex flex-col gap-2 rounded border p-4" style={{ borderColor: C.lineStrong, background: 'rgba(194,161,94,.07)' }}>
            <span style={{ fontFamily: F.inscr, fontSize: 10, fontWeight: 600, letterSpacing: '.22em', color: C.gilt }}>40 MARKS</span>
            <p className="m-0" style={{ fontFamily: F.display, fontSize: 20, lineHeight: 1.3 }}>{q.text}</p>
          </div>
          <textarea
            aria-label="Your answer"
            value={mock.answers[q.id] ?? ''}
            onChange={(e) => onChange({ ...mock, answers: { ...mock.answers, [q.id]: e.target.value } })}
            rows={18}
            className="rounded border p-3"
            style={{ background: C.night, borderColor: C.line, color: C.ivory, fontFamily: F.read, fontSize: 16, lineHeight: 1.65, resize: 'vertical' }}
            placeholder="Write your essay…"
          />
          <span style={{ color: C.muted, fontSize: 13 }}>{words(mock.answers[q.id] ?? '')} words · about 40 minutes per essay</span>
          <button type="button" onClick={() => setOpen(null)} className="night-btn min-h-[48px] rounded border" style={{ borderColor: C.lineStrong, color: C.gold, fontWeight: 600 }}>
            Back to the paper
          </button>
        </>
      ) : (
        <>
          <p className="m-0" style={{ color: C.body, fontSize: 15 }}>Answer three of the four questions. Tap a question to write.</p>
          {mock.questions.map((id, i) => {
            const n = words(mock.answers[id] ?? '')
            return (
              <button key={id} type="button" onClick={() => setOpen(id)} className="night-btn flex flex-col gap-1.5 rounded border p-4 text-left" style={{ borderColor: n >= 30 ? C.gilt : C.line, background: 'rgba(17,20,26,.85)' }}>
                <span style={{ fontFamily: F.inscr, fontSize: 10, fontWeight: 600, letterSpacing: '.2em', color: C.gilt }}>
                  QUESTION {i + 1} · {topicOf(qById(id)).title.toUpperCase()}
                </span>
                <span style={{ fontFamily: F.read, color: C.ivory, fontSize: 16, lineHeight: 1.45 }}>{qById(id).text}</span>
                <span style={{ color: n ? C.gold : C.muted, fontSize: 13 }}>{n ? `${n} words written` : 'Not started'}</span>
              </button>
            )
          })}
          {answered.length > 3 && <p className="m-0" style={{ color: C.ember, fontSize: 14 }}>You’ve answered four. Only the first three will be marked, as in the exam.</p>}
          {phase === 'confirm' ? (
            <div className="flex flex-col gap-2 rounded border p-4" style={{ borderColor: C.lineStrong }}>
              <p className="m-0" style={{ color: C.ivory }}>
                Hand in {Math.min(3, answered.length)} essay{Math.min(3, answered.length) === 1 ? '' : 's'} for marking?{answered.length < 3 ? ' Unanswered questions score zero.' : ''}
              </p>
              {error && <p className="m-0" style={{ color: C.ember, fontSize: 14 }}>{error}</p>}
              <div className="flex gap-2">
                <button type="button" onClick={() => setPhase('writing')} className="night-btn min-h-[48px] flex-1 rounded border" style={{ borderColor: C.line, color: C.body }}>
                  Keep writing
                </button>
                <button type="button" onClick={mark} className="btn-gilt night-btn min-h-[48px] flex-1 rounded" style={{ background: C.gilt, color: C.night, fontWeight: 600 }}>
                  Hand in
                </button>
              </div>
            </div>
          ) : (
            <button type="button" disabled={!answered.length} onClick={() => setPhase('confirm')} className="btn-gilt night-btn min-h-[52px] rounded" style={{ background: C.gilt, color: C.night, fontWeight: 600, opacity: answered.length ? 1 : 0.5 }}>
              {answered.length ? 'Finish and hand in' : 'Write at least one answer to hand in'}
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Abandon this mock? Your answers will be deleted.')) onAbandon()
            }}
            className="night-btn self-center underline"
            style={{ color: C.muted, background: 'none', fontSize: 13.5 }}
          >
            Abandon this mock
          </button>
        </>
      )}
    </NightPage>
  )
}

/* ---------------------------------- results ---------------------------------- */

function Results({ result, marks, onAgain }: { result: MockResult; marks: Record<string, api.Marking>; onAgain: () => void }) {
  const paper = PAPERS.find((p) => p.id === result.paper)!
  const avg = result.essays.length ? result.total / 3 : 0
  const level = levelForTotal(Math.round(avg))
  const weakest = useMemo(() => {
    const es = result.essays
    if (!es.length) return null
    const ao1 = es.reduce((n, e) => n + e.ao1 / 16, 0) / es.length
    const ao2 = es.reduce((n, e) => n + e.ao2 / 24, 0) / es.length
    return ao2 < ao1 ? 'analysis and evaluation (AO2)' : 'knowledge and understanding (AO1)'
  }, [result])
  return (
    <NightPage title="Mock results" eyebrow={paper.title.toUpperCase()} back="/app" backLabel="Back to the hill">
      <div className="flex flex-col items-center gap-1 pt-2 text-center">
        <p className="m-0" style={{ fontFamily: F.display, fontSize: 56, lineHeight: 1, color: C.gold }}>
          {result.total}
          <span style={{ fontSize: 24, color: C.muted }}>/120</span>
        </p>
        <p className="m-0" style={{ color: C.body }}>
          {result.essays.length < 3 ? `${3 - result.essays.length} question${3 - result.essays.length === 1 ? '' : 's'} unanswered. ` : ''}Your essays average about Level {level || 1} work.
        </p>
        <p className="m-0" style={{ color: C.muted, fontSize: 14 }}>Written in {result.minutes} minutes.</p>
      </div>
      {weakest && (
        <p className="m-0 rounded border p-3" style={{ borderColor: C.line, color: C.body, fontSize: 15, lineHeight: 1.55 }}>
          Across this paper, your weaker side was <b style={{ color: C.ivory }}>{weakest}</b>. The essay coach has drills for exactly that.
        </p>
      )}
      {result.essays.map((e) => {
        const q = qById(e.questionId)
        const m = marks[e.questionId]
        return (
          <section key={e.questionId} className="panel-stone flex flex-col gap-2 rounded border p-4" style={{ background: 'rgba(17,20,26,.88)', borderColor: C.line }}>
            <span style={{ fontFamily: F.read, color: C.ivory, fontSize: 15.5, lineHeight: 1.45 }}>{q.text}</span>
            <div className="flex flex-wrap gap-x-4 gap-y-1" style={{ fontSize: 14 }}>
              <span style={{ color: C.gold, fontWeight: 600 }}>{e.total}/40</span>
              <span style={{ color: C.body }}>
                AO1 Level {e.level1} · {e.ao1}/16
              </span>
              <span style={{ color: C.body }}>
                AO2 Level {e.level2} · {e.ao2}/24
              </span>
            </div>
            {m?.verdict && <p className="m-0" style={{ fontFamily: F.read, color: C.body, fontSize: 15, lineHeight: 1.55 }}>{m.verdict}</p>}
            {m?.nextStep && (
              <p className="m-0" style={{ fontFamily: F.read, color: C.body, fontSize: 15, lineHeight: 1.55 }}>
                <b style={{ fontFamily: F.ui, color: C.ivory }}>Next time:</b> {m.nextStep}
              </p>
            )}
            {m && (m.improvements?.length ?? 0) > 0 && (
              <details>
                <summary style={{ color: C.muted, cursor: 'pointer', fontSize: 14 }}>Full feedback</summary>
                <ul className="mt-2 flex flex-col gap-1 pl-5" style={{ fontFamily: F.read, color: C.body, fontSize: 14.5, lineHeight: 1.5 }}>
                  {m.strengths.map((s) => (
                    <li key={`s${s}`}>
                      <b style={{ color: C.sage }}>Strength:</b> {s}
                    </li>
                  ))}
                  {m.improvements.map((s) => (
                    <li key={`i${s}`}>
                      <b style={{ color: C.gold }}>Improve:</b> {s}
                    </li>
                  ))}
                  {m.missing.map((s) => (
                    <li key={`m${s}`}>
                      <b style={{ color: C.muted }}>Could have used:</b> {s}
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </section>
        )
      })}
      <p className="m-0" style={{ color: C.muted, fontSize: 13, lineHeight: 1.5 }}>
        AI marking is a guide, not a grade: it can be a level out either way. Show your teacher any essay where the mark surprises you.
      </p>
      <div className="flex flex-col gap-2">
        <Link to="/app/coach" className="btn-gilt night-btn rounded px-5 py-3 text-center no-underline" style={{ background: C.gilt, color: C.night, fontWeight: 600 }}>
          Go to the essay coach
        </Link>
        <button type="button" onClick={onAgain} className="night-btn min-h-[48px] rounded border" style={{ borderColor: C.line, color: C.body }}>
          Back to mock exams
        </button>
      </div>
    </NightPage>
  )
}
