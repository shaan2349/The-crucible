import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { NightPage } from '../night/NightPage'
import { NIGHT as C, NIGHT_FONT as F } from '../night/theme'
import { Thinking } from '../night/Thinking'
import { PAPERS, TOPICS, type Topic } from '../data/syllabus'
import { DEPTH } from '../data/depth'
import { philosopherById } from '../data/philosophers'
import * as api from '../lib/api'
import { studyTopicIds } from '../lib/review'
import { loadDefences, saveDefence } from '../lib/storage'

/**
 * Defend your judgement: state a judgement on a debate from the specification,
 * then answer three objections from the course's thinkers in writing, as you
 * would in an evaluation paragraph. Your replies are saved for your essays.
 */
const ROUNDS = 3
const coachTopic = (t: Topic): api.CoachTopic => ({
  title: t.title,
  thinkers: t.thinkers.map((id) => philosopherById(id)?.name ?? id).concat(t.alsoNamed ?? []),
  debates: t.debates,
})

export function Defend() {
  const { topic: tid } = useParams()
  const topic = tid ? TOPICS.find((t) => t.id === tid) : undefined
  const [debate, setDebate] = useState<string | null>(null)
  if (topic && debate) return <Exchange topic={topic} debate={debate} onDone={() => setDebate(null)} />
  if (topic) return <ChooseDebate topic={topic} onChoose={setDebate} />
  return <ChooseTopic />
}

function ChooseTopic() {
  const navigate = useNavigate()
  const study = studyTopicIds()
  const saved = loadDefences()
  return (
    <NightPage title="Defend your judgement" eyebrow="ARGUMENT PRACTICE" back="/app" backLabel="Back to the hill">
      <p className="m-0" style={{ fontFamily: F.read, fontSize: 16.5, lineHeight: 1.6, color: C.body }}>
        State your judgement on a debate from the specification. Then three thinkers from the course raise the strongest objections they can, and you answer each one in writing, exactly as you would in an evaluation paragraph.
      </p>
      {PAPERS.map((p) => (
        <section key={p.id} className="flex flex-col gap-1.5">
          <h2 className="m-0" style={{ fontFamily: F.inscr, fontSize: 10.5, fontWeight: 600, letterSpacing: '.22em', color: C.gilt }}>
            {p.title.toUpperCase()}
          </h2>
          {TOPICS.filter((t) => t.paper === p.id && study.includes(t.id)).map((t) => {
            const n = saved.filter((d) => d.topic === t.id).length
            return (
              <button key={t.id} type="button" onClick={() => navigate(`/app/defend/${t.id}`)} className="night-btn flex min-h-[48px] items-center justify-between gap-2 rounded border px-3 text-left" style={{ borderColor: C.line, color: C.ivory }}>
                <span>{t.title}</span>
                {n > 0 && <span style={{ color: C.sage, fontSize: 12.5 }}>{n} defended</span>}
              </button>
            )
          })}
        </section>
      ))}
      <Link to="/app/cards" style={{ color: C.muted, fontSize: 14 }}>
        Missing a topic? Change your topics
      </Link>
    </NightPage>
  )
}

function ChooseDebate({ topic, onChoose }: { topic: Topic; onChoose: (d: string) => void }) {
  const saved = loadDefences().filter((d) => d.topic === topic.id).reverse()
  return (
    <NightPage title="Defend your judgement" eyebrow={topic.title.toUpperCase()} back="/app/defend" backLabel="Choose another topic">
      <p className="m-0" style={{ color: C.body, fontSize: 15.5 }}>Choose a debate the exam can ask about:</p>
      {topic.debates.map((d) => (
        <button key={d} type="button" onClick={() => onChoose(d)} className="night-btn rounded border p-3.5 text-left" style={{ borderColor: C.line, background: 'rgba(17,20,26,.8)', color: C.ivory, fontFamily: F.read, fontSize: 16, lineHeight: 1.45 }}>
          {d}
        </button>
      ))}
      {saved.length > 0 && (
        <section className="flex flex-col gap-2 pt-2">
          <h2 className="m-0" style={{ fontFamily: F.inscr, fontSize: 10.5, fontWeight: 600, letterSpacing: '.22em', color: C.gilt }}>
            YOUR DEFENDED JUDGEMENTS
          </h2>
          {saved.map((s) => (
            <details key={s.at} className="rounded border p-3" style={{ borderColor: C.line }}>
              <summary style={{ cursor: 'pointer', color: C.ivory, fontFamily: F.read, fontSize: 15, lineHeight: 1.45 }}>{s.revisedJudgement || s.judgement}</summary>
              <div className="mt-2 flex flex-col gap-2" style={{ fontFamily: F.read, fontSize: 14.5, lineHeight: 1.55, color: C.body }}>
                <span style={{ color: C.muted }}>On: {s.debate}</span>
                {s.rounds.map((r, i) => (
                  <span key={i}>
                    <b style={{ color: C.gold }}>{r.thinker}:</b> {r.objection}
                    <br />
                    <b style={{ color: C.ivory }}>You:</b> {r.reply}
                  </span>
                ))}
              </div>
            </details>
          ))}
        </section>
      )}
    </NightPage>
  )
}

function Exchange({ topic, debate, onDone }: { topic: Topic; debate: string; onDone: () => void }) {
  const navigate = useNavigate()
  const [judgement, setJudgement] = useState('')
  const [locked, setLocked] = useState(false)
  const [rounds, setRounds] = useState<api.DefenceRound[]>([])
  const [current, setCurrent] = useState<Partial<api.Objection> | null>(null)
  const [reply, setReply] = useState('')
  const [review, setReview] = useState<Partial<api.DefenceReview> | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const bottom = useRef<HTMLDivElement>(null)
  useEffect(() => {
    window.setTimeout(() => bottom.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }), 80)
  }, [rounds.length, current?.thinker, review?.outcome])

  const lines = DEPTH[topic.id]?.lines ?? []
  const words = (s: string) => (s.trim() ? s.trim().split(/\s+/).length : 0)

  async function nextObjection(done: api.DefenceRound[]) {
    setBusy(true)
    setError(null)
    setCurrent({})
    try {
      const o = await api.defendObjection({ debate, judgement, rounds: done, topic: coachTopic(topic) }, setCurrent)
      setCurrent(o)
    } catch (e) {
      setCurrent(null)
      setError((e as Error).message || 'The objection didn’t arrive. Try again.')
    } finally {
      setBusy(false)
    }
  }

  async function finish(done: api.DefenceRound[]) {
    setBusy(true)
    setError(null)
    setReview({})
    try {
      const r = await api.defendReview({ debate, judgement, rounds: done, topic: coachTopic(topic) }, setReview)
      setReview(r)
      saveDefence({ topic: topic.id, debate, judgement, rounds: done.map((x, i) => ({ ...x, rating: r.rounds[i]?.rating })), outcome: r.outcome, revisedJudgement: r.revisedJudgement, at: Date.now() })
    } catch (e) {
      setReview(null)
      setError((e as Error).message || 'The review didn’t arrive. Try again.')
    } finally {
      setBusy(false)
    }
  }

  function sendReply() {
    if (!current?.objection) return
    const done = [...rounds, { thinker: current.thinker ?? 'An examiner', objection: current.objection, reply: reply.trim() }]
    setRounds(done)
    setCurrent(null)
    setReply('')
    if (done.length >= ROUNDS) finish(done)
    else nextObjection(done)
  }

  const finished = !!review?.outcome && !busy
  return (
    <NightPage tabs={false} title="Defend your judgement" eyebrow={topic.title.toUpperCase()} back={`/app/defend/${topic.id}`} backLabel="Choose another debate">
      <div className="flex flex-col gap-1 rounded border p-4" style={{ borderColor: C.lineStrong, background: 'rgba(194,161,94,.07)' }}>
        <span style={{ fontFamily: F.inscr, fontSize: 10, fontWeight: 600, letterSpacing: '.22em', color: C.gilt }}>THE DEBATE</span>
        <span style={{ fontFamily: F.display, fontSize: 19, lineHeight: 1.3 }}>{debate}</span>
      </div>

      {!locked ? (
        <>
          <label htmlFor="judgement" className="flex flex-col gap-1.5">
            <span style={{ color: C.ivory, fontWeight: 600 }}>Your judgement, and the main reason for it</span>
            <textarea id="judgement" value={judgement} onChange={(e) => setJudgement(e.target.value)} rows={4} className="rounded border p-3" style={{ background: C.night, borderColor: C.line, color: C.ivory, fontFamily: F.read, fontSize: 16, lineHeight: 1.6 }} placeholder="I will argue that…" />
          </label>
          {lines.length > 0 && (
            <details>
              <summary style={{ color: C.muted, cursor: 'pointer', fontSize: 14 }}>Need a starting point? Lines you could argue</summary>
              <div className="mt-2 flex flex-col gap-1.5">
                {lines.map((l) => (
                  <button key={l.thesis} type="button" onClick={() => setJudgement(l.thesis)} className="night-btn rounded border p-2.5 text-left" style={{ borderColor: C.line, color: C.body, fontFamily: F.read, fontSize: 14.5, lineHeight: 1.45 }}>
                    {l.thesis}
                  </button>
                ))}
              </div>
            </details>
          )}
          <button
            type="button"
            disabled={judgement.trim().length < 25}
            onClick={() => {
              setLocked(true)
              nextObjection([])
            }}
            className="btn-gilt night-btn min-h-[52px] rounded"
            style={{ background: C.gilt, color: C.night, fontWeight: 600, opacity: judgement.trim().length < 25 ? 0.5 : 1 }}
          >
            Face the first objection
          </button>
        </>
      ) : (
        <p className="m-0 rounded border p-3" style={{ borderColor: C.line, fontFamily: F.read, fontSize: 15.5, lineHeight: 1.55, color: C.ivory }}>
          <b style={{ fontFamily: F.ui, color: C.gold }}>You:</b> {judgement}
        </p>
      )}

      {rounds.map((r, i) => (
        <div key={i} className="flex flex-col gap-2">
          <Objection n={i + 1} thinker={r.thinker} text={r.objection} />
          <p className="m-0 rounded border p-3" style={{ borderColor: C.line, fontFamily: F.read, fontSize: 15.5, lineHeight: 1.55, color: C.body }}>
            <b style={{ fontFamily: F.ui, color: C.ivory }}>Your reply:</b> {r.reply}
          </p>
          {review?.rounds?.[i] && (
            <p className="m-0" style={{ fontSize: 14.5, lineHeight: 1.5, color: C.body }}>
              <b style={{ color: review.rounds[i].rating === 'strong' ? C.sage : review.rounds[i].rating === 'weak' ? C.ember : C.gold }}>{review.rounds[i].rating}:</b> {review.rounds[i].comment}
            </p>
          )}
        </div>
      ))}

      {current && (current.objection || busy) && !review && (
        <>
          {current.objection ? <Objection n={rounds.length + 1} thinker={current.thinker ?? '…'} text={current.objection} /> : <Thinking text="A thinker is preparing an objection" eta={6} />}
          {current.objection && !busy && (
            <>
              <label htmlFor="reply" className="flex flex-col gap-1.5">
                <span style={{ color: C.ivory, fontWeight: 600 }}>Your reply · {words(reply)} words</span>
                <textarea id="reply" value={reply} onChange={(e) => setReply(e.target.value)} rows={6} className="rounded border p-3" style={{ background: C.night, borderColor: C.line, color: C.ivory, fontFamily: F.read, fontSize: 16, lineHeight: 1.6 }} placeholder="Answer the objection directly: concede what you must, then say why your judgement still stands, or how you would refine it." />
              </label>
              <div className="flex gap-2">
                {rounds.length > 0 && (
                  <button type="button" onClick={() => finish(rounds)} className="night-btn min-h-[48px] flex-1 rounded border" style={{ borderColor: C.line, color: C.body }}>
                    Stop and review
                  </button>
                )}
                <button type="button" disabled={words(reply) < 15} onClick={sendReply} className="btn-gilt night-btn min-h-[48px] flex-[2] rounded" style={{ background: C.gilt, color: C.night, fontWeight: 600, opacity: words(reply) < 15 ? 0.5 : 1 }}>
                  {rounds.length + 1 >= ROUNDS ? 'Reply and finish' : 'Reply'}
                </button>
              </div>
            </>
          )}
        </>
      )}

      {busy && review && !review.outcome && <Thinking text="Reviewing your defence" eta={10} />}
      {error && <p className="m-0" style={{ color: C.ember }}>{error}</p>}

      {review?.outcome && (
        <section className="panel-stone night-enter flex flex-col gap-2.5 rounded border p-4" style={{ background: 'rgba(17,20,26,.9)', borderColor: C.lineStrong }}>
          <h2 className="m-0" style={{ fontFamily: F.inscr, fontSize: 10.5, fontWeight: 600, letterSpacing: '.24em', color: C.gilt }}>
            {review.outcome === 'held' ? 'YOUR JUDGEMENT HELD' : review.outcome === 'refined' ? 'YOU REFINED YOUR JUDGEMENT' : 'OBJECTIONS LEFT STANDING'}
          </h2>
          {review.verdict && <p className="m-0" style={{ fontFamily: F.read, fontSize: 15.5, lineHeight: 1.6, color: C.body }}>{review.verdict}</p>}
          {review.revisedJudgement && (
            <p className="m-0" style={{ fontFamily: F.read, fontSize: 15.5, lineHeight: 1.6, color: C.body }}>
              <b style={{ fontFamily: F.ui, color: C.ivory }}>Where your judgement now stands:</b> {review.revisedJudgement}
            </p>
          )}
          {review.advice && (
            <p className="m-0" style={{ fontFamily: F.read, fontSize: 15.5, lineHeight: 1.6, color: C.body }}>
              <b style={{ fontFamily: F.ui, color: C.ivory }}>In your essay:</b> {review.advice}
            </p>
          )}
          {finished && <p className="m-0" style={{ color: C.sage, fontSize: 14 }}>Saved to this topic’s defended judgements, ready for your essays.</p>}
        </section>
      )}
      {finished && (
        <div className="flex flex-col gap-2">
          <button type="button" onClick={onDone} className="btn-gilt night-btn min-h-[50px] rounded" style={{ background: C.gilt, color: C.night, fontWeight: 600 }}>
            Defend another judgement
          </button>
          <button type="button" onClick={() => navigate(`/app/course/${topic.id}`)} className="night-btn min-h-[46px] rounded border" style={{ borderColor: C.line, color: C.body }}>
            Back to the topic
          </button>
        </div>
      )}
      <div ref={bottom} />
    </NightPage>
  )
}

function Objection({ n, thinker, text }: { n: number; thinker: string; text: string }) {
  return (
    <div className="flex flex-col gap-1.5 rounded border p-4" style={{ borderColor: 'rgba(224,122,98,.45)', background: 'rgba(224,122,98,.06)' }}>
      <span style={{ fontFamily: F.inscr, fontSize: 10, fontWeight: 600, letterSpacing: '.2em', color: C.ember }}>
        OBJECTION {n} OF {ROUNDS} · {thinker.toUpperCase()}
      </span>
      <span style={{ fontFamily: F.read, fontSize: 16, lineHeight: 1.55, color: C.ivory }}>{text}</span>
    </div>
  )
}
