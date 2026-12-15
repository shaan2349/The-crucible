import { useEffect, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft } from '../night/icons'
import { NIGHT as C, NIGHT_FONT as F } from '../night/theme'
import { PAPERS, type Topic } from '../data/syllabus'
import type { Block, DeepDebate, Guide } from '../data/guide'
import { PARAGRAPH_TASKS } from '../data/drills'
import { markNotesRead } from '../lib/storage'
import { TabBar } from '../night/TabBar'

/**
 * A topic's notes as a clean revision guide: one readable column, a summary
 * first, then the specification's content in order, the debates and an
 * essay plan. Flashcards and practice are a tap away at the top and bottom.
 */
export function GuidePage({ topic, guide }: { topic: Topic; guide: Guide }) {
  const navigate = useNavigate()
  const [contents, setContents] = useState(false)
  const paper = PAPERS.find((p) => p.id === topic.paper)!
  useEffect(() => {
    document.getElementById('guide-scroll')?.scrollTo({ top: 0 })
  }, [topic.id])

  const go = (id: string) => {
    setContents(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  const anchors = [
    { id: 'nutshell', label: 'In a nutshell' },
    { id: 'checklist', label: 'What you need to know' },
    ...guide.sections.map((s, i) => ({ id: `s${i}`, label: s.heading })),
    { id: 'debates', label: 'The debates' },
    ...(guide.deep ?? []).map((d, i) => ({ id: `d-${d.id}`, label: `${i + 1}. ${d.question}` })),
    { id: 'plan', label: 'Essay plan' },
    { id: 'terms', label: 'Key terms' },
  ]

  return createPortal(
    <div className="fixed inset-0 z-[60] flex flex-col" style={{ background: '#0E1014', color: C.ivory, fontFamily: F.ui }}>
      <header className="relative z-[2] flex items-center gap-2 border-b px-3 py-2" style={{ borderColor: 'rgba(255,255,255,.08)', background: '#0E1014', paddingTop: 'max(8px, env(safe-area-inset-top))' }}>
        <button type="button" onClick={() => navigate('/app/course')} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full" aria-label="Back to all topics" style={{ color: C.ivory }}>
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="min-w-0 flex-1">
          <div className="truncate" style={{ fontWeight: 600, fontSize: 16 }}>{topic.title}</div>
          <div style={{ fontSize: 12.5, color: C.muted }}>
            {paper.short} · Year {topic.year}
          </div>
        </div>
        <button type="button" onClick={() => setContents((c) => !c)} aria-expanded={contents} className="shrink-0 rounded-full px-3 py-2" style={{ fontSize: 14, color: C.ivory, background: 'rgba(255,255,255,.07)' }}>
          Contents
        </button>
      </header>

      {contents && (
        <nav aria-label="Contents" className="absolute inset-x-0 z-[3] mx-auto max-h-[70vh] w-full max-w-[680px] overflow-y-auto border-b px-5 py-3" style={{ top: 'calc(max(8px, env(safe-area-inset-top)) + 56px)', background: '#15181E', borderColor: 'rgba(255,255,255,.08)' }}>
          <ol className="m-0 flex list-none flex-col p-0">
            {anchors.map((a) => (
              <li key={a.id}>
                <button type="button" onClick={() => go(a.id)} className="w-full py-2.5 text-left" style={{ fontSize: 15.5, color: C.body }}>
                  {a.label}
                </button>
              </li>
            ))}
          </ol>
        </nav>
      )}

      <main id="guide-scroll" className="min-h-0 flex-1 overflow-y-auto">
        <article className="mx-auto w-full max-w-[680px] px-5 pb-24 pt-6" style={{ fontFamily: F.read, fontSize: 17, lineHeight: 1.7, color: C.body }}>
          <h1 className="m-0" style={{ fontFamily: F.display, fontWeight: 400, fontSize: 32, lineHeight: 1.15, color: C.ivory }}>
            {topic.title}
          </h1>
          <Quick topic={topic.id} />

          <H id="nutshell">In a nutshell</H>
          <ul className="m-0 flex list-disc flex-col gap-2 pl-5 marker:text-[#8A8F98]">
            {guide.nutshell.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>

          <H id="checklist">What you need to know</H>
          <p className="mb-2 mt-0" style={{ fontFamily: F.ui, fontSize: 14, color: C.muted }}>
            From the OCR specification. Every point is covered below.
          </p>
          <ul className="m-0 flex flex-col gap-1.5 p-0" style={{ listStyle: 'none' }}>
            {guide.checklist.map((c) => (
              <li key={c} className="flex gap-2.5">
                <span aria-hidden style={{ color: C.gilt }}>✓</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>

          {guide.sections.map((s, i) => (
            <section key={s.heading}>
              <H id={`s${i}`}>{s.heading}</H>
              <div className="flex flex-col gap-4">
                {s.blocks.map((b, j) => (
                  <BlockView key={j} b={b} />
                ))}
              </div>
            </section>
          ))}

          <H id="debates">The debates</H>
          {guide.deep ? (
            <>
              <p className="mb-2 mt-0" style={{ fontFamily: F.ui, fontSize: 14.5, lineHeight: 1.55, color: C.muted }}>
                Evaluation is worth 24 of the 40 marks. Each debate below is argued the way a top-band essay argues it: a point, the best reply, the counter-reply, then a judgement.
              </p>
              <div className="flex flex-col gap-12">
                {guide.deep.map((d, i) => (
                  <Deep key={d.id} n={i + 1} d={d} topic={topic.id} />
                ))}
              </div>
            </>
          ) : (
            <p className="mb-4 mt-0" style={{ fontFamily: F.ui, fontSize: 14, color: C.muted }}>
              The questions the specification says you should be able to argue.
            </p>
          )}
          <div className="flex flex-col gap-6">
            {guide.debates.map((d) => (
              <div key={d.question} className="flex flex-col gap-3">
                <h3 className="m-0" style={{ fontFamily: F.ui, fontSize: 17, fontWeight: 600, lineHeight: 1.4, color: C.ivory }}>
                  {d.question}
                </h3>
                <Columns left={{ title: 'Yes', items: d.for }} right={{ title: 'No', items: d.against }} />
                <p className="m-0">
                  <b style={{ color: C.ivory }}>A judgement you could reach: </b>
                  {d.judgement}
                </p>
              </div>
            ))}
          </div>

          <H id="plan">Essay plan</H>
          <div className="flex flex-col gap-3 rounded-lg p-4" style={{ background: 'rgba(255,255,255,.04)' }}>
            <p className="m-0" style={{ fontFamily: F.ui, fontWeight: 600, color: C.ivory }}>{guide.essayPlan.question}</p>
            <p className="m-0">
              <b style={{ color: C.ivory }}>Thesis: </b>
              {guide.essayPlan.thesis}
            </p>
            <ol className="m-0 flex list-decimal flex-col gap-2 pl-5 marker:text-[#8A8F98]">
              {guide.essayPlan.paragraphs.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ol>
            <p className="m-0">
              <b style={{ color: C.ivory }}>Conclusion: </b>
              {guide.essayPlan.conclusion}
            </p>
          </div>

          <H id="terms">Key terms</H>
          <dl className="m-0 flex flex-col gap-3">
            {guide.terms.map(([t, d]) => (
              <div key={t}>
                <dt style={{ fontFamily: F.ui, fontWeight: 600, color: C.ivory }}>{t}</dt>
                <dd className="m-0">{d}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-12 flex flex-col gap-3 border-t pt-6" style={{ borderColor: 'rgba(255,255,255,.08)', fontFamily: F.ui }}>
            <button
              type="button"
              onClick={() => {
                markNotesRead(topic.id)
                navigate(`/app/cards/${topic.id}`)
              }}
              className="rounded-lg py-3.5"
              style={{ background: C.gilt, color: '#0E1014', fontWeight: 600, fontSize: 16 }}
            >
              Done reading: test yourself on the flashcards
            </button>
            <Link to={`/app/course/${topic.id}?tab=practice`} className="py-2 text-center no-underline" style={{ color: C.muted, fontSize: 15 }}>
              Practise an exam question on this topic
            </Link>
          </div>
        </article>
      </main>
      <TabBar />
    </div>,
    document.body,
  )
}

const pill = 'rounded-full px-3.5 py-2 no-underline'
const pillStyle = { background: 'rgba(255,255,255,.07)', color: C.ivory, fontSize: 14 }

/** One debate argued in depth: how it is asked, the line, the chain of moves, a judgement, the traps, and what to do next. */
function Deep({ n, d, topic }: { n: number; d: DeepDebate; topic: string }) {
  const [model, setModel] = useState(false)
  const task = d.drill ? PARAGRAPH_TASKS.find((t) => t.id === d.drill) : undefined
  const label = { fontFamily: F.ui, fontSize: 12.5, fontWeight: 600, letterSpacing: '.06em', textTransform: 'uppercase' as const }
  return (
    <section id={`d-${d.id}`} className="flex scroll-mt-4 flex-col gap-4">
      <h3 className="m-0" style={{ fontFamily: F.display, fontWeight: 400, fontSize: 21, lineHeight: 1.3, color: C.ivory }}>
        <span style={{ color: C.gilt }}>{n}. </span>
        {d.question}
      </h3>
      <div style={{ fontFamily: F.ui, fontSize: 14.5, lineHeight: 1.5, color: C.muted }}>
        <div style={label}>How it’s asked</div>
        <ul className="m-0 mt-1 flex list-disc flex-col gap-1 pl-5 marker:text-[#8A8F98]">
          {d.asked.map((q) => (
            <li key={q} style={{ fontStyle: 'italic' }}>{q}</li>
          ))}
        </ul>
      </div>
      <div className="rounded-lg px-4 py-3" style={{ background: 'rgba(194,161,94,.1)', borderLeft: `3px solid ${C.gilt}` }}>
        <div style={{ ...label, color: C.gilt }}>The line to argue</div>
        <p className="m-0 mt-1" style={{ color: C.ivory }}>{d.line}</p>
      </div>
      <ol className="m-0 flex list-none flex-col gap-4 p-0">
        {d.moves.map((m, i) => (
          <li key={i} className="rounded-lg p-4" style={{ background: 'rgba(255,255,255,.04)' }}>
            <Step tag={`Point ${i + 1}`} colour={C.ivory}>{m.point}</Step>
            <Step tag="Reply" colour={C.ember}>{m.reply}</Step>
            <Step tag="Counter" colour={C.sage} last>{m.counter}</Step>
          </li>
        ))}
      </ol>
      <p className="m-0">
        <b style={{ color: C.ivory }}>Judgement: </b>
        {d.judgement}
      </p>
      <div className="rounded-lg px-4 py-3" style={{ background: 'rgba(224,122,98,.08)', fontFamily: F.ui, fontSize: 15, lineHeight: 1.5 }}>
        <div style={{ ...label, color: C.ember }}>Mistakes that cost marks</div>
        <ul className="m-0 mt-1 flex list-disc flex-col gap-1 pl-5 marker:text-[#8A8F98]">
          {d.traps.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
      {task?.level6 && (
        <div>
          <button type="button" onClick={() => setModel((v) => !v)} aria-expanded={model} className="py-1 text-left" style={{ fontFamily: F.ui, fontSize: 15, color: C.gold }}>
            {model ? 'Hide the top-band paragraph' : 'Show a top-band paragraph'}
          </button>
          {model && (
            <blockquote className="m-0 mt-2 border-l-2 pl-4" style={{ borderColor: C.gilt, color: C.ivory }}>
              {task.level6}
            </blockquote>
          )}
        </div>
      )}
      <div className="flex flex-wrap gap-2" style={{ fontFamily: F.ui }}>
        {task && (
          <Link to={`/app/coach/paragraph/${task.id}`} className={pill} style={{ ...pillStyle, background: C.gilt, color: '#0E1014', fontWeight: 600 }}>
            Write this paragraph, get it marked
          </Link>
        )}
        <Link to={`/app/cards/${topic}/${d.id}`} className={pill} style={pillStyle}>
          Flashcards for this debate
        </Link>
      </div>
    </section>
  )
}

function Step({ tag, colour, last, children }: { tag: string; colour: string; last?: boolean; children: ReactNode }) {
  return (
    <div className={`border-l-2 pl-3 ${last ? '' : 'mb-3'}`} style={{ borderColor: colour }}>
      <div style={{ fontFamily: F.ui, fontSize: 12, fontWeight: 600, color: colour, letterSpacing: '.06em', textTransform: 'uppercase' }}>{tag}</div>
      <p className="m-0" style={{ fontSize: 16, lineHeight: 1.6 }}>{children}</p>
    </div>
  )
}

function Quick({ topic }: { topic: string }) {
  return (
    <div className="mt-3 flex flex-wrap gap-2" style={{ fontFamily: F.ui }}>
      <Link to={`/app/cards/${topic}`} className="rounded-full px-3.5 py-1.5 no-underline" style={{ background: 'rgba(255,255,255,.07)', color: C.ivory, fontSize: 14 }}>
        Flashcards
      </Link>
      <Link to={`/app/course/${topic}?tab=practice`} className="rounded-full px-3.5 py-1.5 no-underline" style={{ background: 'rgba(255,255,255,.07)', color: C.ivory, fontSize: 14 }}>
        Exam practice
      </Link>
    </div>
  )
}

function H({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="mb-3 mt-10 scroll-mt-4" style={{ fontFamily: F.display, fontWeight: 400, fontSize: 24, lineHeight: 1.25, color: C.ivory }}>
      {children}
    </h2>
  )
}

function Columns({ left, right }: { left: { title: string; items: string[] }; right: { title: string; items: string[] } }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2" style={{ fontSize: 16 }}>
      {[
        { ...left, colour: C.sage },
        { ...right, colour: C.ember },
      ].map((c) => (
        <div key={c.title} className="rounded-lg p-3.5" style={{ background: 'rgba(255,255,255,.04)', borderTop: `2px solid ${c.colour}` }}>
          <div style={{ fontFamily: F.ui, fontSize: 13, fontWeight: 600, color: c.colour, marginBottom: 6 }}>{c.title}</div>
          <ul className="m-0 flex list-disc flex-col gap-1.5 pl-4 marker:text-[#8A8F98]">
            {c.items.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

function BlockView({ b }: { b: Block }) {
  if ('p' in b) return <p className="m-0">{b.p}</p>
  if ('list' in b)
    return (
      <ul className="m-0 flex list-disc flex-col gap-1.5 pl-5 marker:text-[#8A8F98]">
        {b.list.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
    )
  if ('quote' in b)
    return (
      <figure className="m-0 border-l-2 pl-4" style={{ borderColor: C.gilt }}>
        <blockquote className="m-0" style={{ fontStyle: 'italic', color: C.ivory }}>“{b.quote}”</blockquote>
        <figcaption style={{ fontFamily: F.ui, fontSize: 13.5, color: C.muted, marginTop: 4 }}>{b.source}</figcaption>
      </figure>
    )
  if ('scholar' in b)
    return (
      <p className="m-0">
        <b style={{ color: C.ivory }}>{b.scholar}: </b>
        {b.view}
      </p>
    )
  if ('table' in b)
    return (
      <div className="overflow-x-auto rounded-lg" style={{ border: '1px solid rgba(255,255,255,.1)' }}>
        <table className="w-full border-collapse" style={{ fontFamily: F.ui, fontSize: 14.5, lineHeight: 1.45 }}>
          <thead>
            <tr>
              {b.table.head.map((h, i) => (
                <th key={i} className="px-3 py-2 text-left" style={{ background: 'rgba(255,255,255,.06)', color: C.ivory, fontWeight: 600 }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {b.table.rows.map((r, i) => (
              <tr key={i} style={{ borderTop: '1px solid rgba(255,255,255,.07)' }}>
                {r.map((c, j) => (
                  <td key={j} className="px-3 py-2 align-top" style={{ color: j === 0 ? C.ivory : C.body }}>
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  if ('strengths' in b) return <Columns left={{ title: 'Strengths', items: b.strengths }} right={{ title: 'Weaknesses', items: b.weaknesses }} />
  if ('tip' in b)
    return (
      <p className="m-0 rounded-lg px-4 py-3" style={{ background: 'rgba(194,161,94,.1)', fontFamily: F.ui, fontSize: 15, lineHeight: 1.55, color: C.ivory }}>
        <b>Exam tip: </b>
        {b.tip}
      </p>
    )
  return null
}
