import { useState } from 'react'
import { NightPage } from '../night/NightPage'
import { NIGHT as C, NIGHT_FONT as F } from '../night/theme'
import { FeedbackButton } from '../night/Feedback'
import { PAPERS, TOPICS } from '../data/syllabus'
import { NOTES } from '../data/notes'
import { QUIZZES } from '../data/quizzes'
import { cardsFor, KIND_LABEL } from '../data/cards'
import { DepthView, NotesView } from './Course'
import { DEPTH } from '../data/depth'

/**
 * For teachers: every revision note, flashcard and quiz question for one
 * topic on a single page, with a way to flag anything that is wrong.
 */
export function Review() {
  const [tid, setTid] = useState(TOPICS[0].id)
  const topic = TOPICS.find((t) => t.id === tid)!
  const notes = NOTES[tid]
  const cards = cardsFor(tid)
  const quiz = QUIZZES[tid] ?? []
  const totalCards = TOPICS.reduce((n, t) => n + cardsFor(t.id).length, 0)

  return (
    <NightPage title="Content review" eyebrow="FOR TEACHERS">
      <p className="m-0" style={{ fontFamily: F.read, fontSize: 16, lineHeight: 1.6, color: C.body }}>
        Everything students learn from, one topic at a time: {TOPICS.length} topics, {totalCards} flashcards, and the notes and quizzes. If anything is wrong, unclear or missing, use <b style={{ color: C.ivory }}>Flag</b> beside it. Reports are anonymous and are read and fixed.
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

      <Heading title="Specification debates" />
      <ul className="m-0 flex flex-col gap-1.5 pl-5" style={{ color: C.body, fontFamily: F.read, fontSize: 15, lineHeight: 1.5 }}>
        {topic.debates.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>

      {notes && (
        <>
          <Heading title="Revision notes" action={<FeedbackButton quiet label="Flag" refId={`notes:${tid}`} kind="review" prompt="What’s wrong or missing in these notes?" />} />
          <NotesView notes={notes} />
        </>
      )}

      {DEPTH[tid] && (
        <>
          <Heading title="The A* layer" action={<FeedbackButton quiet label="Flag" refId={`depth:${tid}`} kind="review" prompt="What’s wrong or missing in the A* layer?" />} />
          <DepthView depth={DEPTH[tid]} />
        </>
      )}

      <Heading title={`Flashcards (${cards.length})`} />
      <ol className="m-0 flex flex-col gap-2 p-0" style={{ listStyle: 'none' }}>
        {cards.map((c, i) => (
          <li key={c.id} className="flex flex-col gap-1 rounded border p-3" style={{ borderColor: C.line, background: 'rgba(17,20,26,.8)' }}>
            <div className="flex items-center justify-between gap-2">
              <span style={{ fontFamily: F.inscr, fontSize: 9.5, fontWeight: 600, letterSpacing: '.2em', color: C.gilt }}>
                {i + 1} · {KIND_LABEL[c.kind].toUpperCase()}
              </span>
              <FeedbackButton quiet label="Flag" refId={c.id} kind="review" prompt="What’s wrong with this card?" />
            </div>
            <span style={{ fontWeight: 600, color: C.ivory, fontSize: 15 }}>{c.front}</span>
            <span style={{ fontFamily: F.read, color: C.body, fontSize: 15, lineHeight: 1.5 }}>{c.back}</span>
          </li>
        ))}
      </ol>

      {quiz.length > 0 && (
        <>
          <Heading title={`Quiz questions (${quiz.length})`} />
          <ol className="m-0 flex flex-col gap-2 p-0" style={{ listStyle: 'none' }}>
            {quiz.map((q, i) => (
              <li key={q.q} className="flex flex-col gap-1 rounded border p-3" style={{ borderColor: C.line, background: 'rgba(17,20,26,.8)' }}>
                <div className="flex items-start justify-between gap-2">
                  <span style={{ fontWeight: 600, color: C.ivory, fontSize: 15 }}>
                    {i + 1}. {q.q}
                  </span>
                  <FeedbackButton quiet label="Flag" refId={`quiz:${tid}:${i}`} kind="review" prompt="What’s wrong with this question?" />
                </div>
                <span style={{ color: C.sage, fontSize: 14.5 }}>Answer: {q.options[q.answer]}</span>
                <span style={{ fontFamily: F.read, color: C.body, fontSize: 14.5, lineHeight: 1.5 }}>{q.why}</span>
              </li>
            ))}
          </ol>
        </>
      )}
    </NightPage>
  )
}

function Heading({ title, action }: { title: string; action?: React.ReactNode }) {
  return (
    <div className="mt-3 flex items-center justify-between gap-3 border-b pb-1.5" style={{ borderColor: C.line }}>
      <h2 className="m-0" style={{ fontFamily: F.display, fontWeight: 400, fontSize: 22 }}>{title}</h2>
      {action}
    </div>
  )
}
