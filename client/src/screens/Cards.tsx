import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { NightPage } from '../night/NightPage'
import { NIGHT as C, NIGHT_FONT as F } from '../night/theme'
import { FeedbackButton } from '../night/Feedback'
import { KIND_LABEL, cardsFor, subtopicsFor, type Card } from '../data/cards'
import { PAPERS, TOPICS } from '../data/syllabus'
import { buildSession, dueCards, minutesFor, startedTopicIds, statsFor, topicStats } from '../lib/review'
import { KNOWN_BOX, cardStreak, loadCardStates, rateCard } from '../lib/storage'

/**
 * The Oracle: flashcards with spaced repetition. /app/cards lists every
 * topic on the course; /app/cards/review reviews everything due; and
 * /app/cards/:topic studies one topic, new and due cards together.
 */
export function Cards() {
  const { topic: tid, sub: sid } = useParams()
  if (tid === 'review')
    return (
      <NightPage title="Today’s review" eyebrow="FLASHCARDS" back="/app/cards" backLabel="Back to all topics">
        <Session key="review" topics={startedTopicIds()} single={false} newLimit={0} />
      </NightPage>
    )
  const topic = tid ? TOPICS.find((t) => t.id === tid) : undefined
  const subs = topic ? subtopicsFor(topic.id) : []
  const sub = sid ? subs.find((x) => x.id === sid) : undefined
  const eyebrow = topic ? `FLASHCARDS · ${PAPERS.find((p) => p.id === topic.paper)!.short.toUpperCase()}` : ''
  if (topic && sub)
    return (
      <NightPage title={sub.title} eyebrow={topic.title.toUpperCase()} back={`/app/cards/${topic.id}`} backLabel="Back to the topic">
        <Session key={`${topic.id}/${sub.id}`} topics={[topic.id]} sub={sub.id} single newLimit={50} />
      </NightPage>
    )
  if (topic && sid !== 'all')
    return (
      <NightPage title={topic.title} eyebrow={eyebrow} back="/app/cards" backLabel="Back to all topics">
        <TopicDeck topic={topic.id} />
      </NightPage>
    )
  if (topic)
    return (
      <NightPage title={topic.title} eyebrow={eyebrow} back={`/app/cards/${topic.id}`} backLabel="Back to the topic">
        <Session key={topic.id} topics={[topic.id]} single newLimit={20} />
      </NightPage>
    )
  return <OracleHome />
}

function OracleHome() {
  const states = useMemo(loadCardStates, [])
  const started = startedTopicIds(states)
  const due = dueCards(started, states).length
  const streak = cardStreak()
  return (
    <NightPage title="Flashcards" eyebrow="ALL 30 TOPICS" back="/app" backLabel="Back to the hill">
      {due > 0 ? (
        <Link to="/app/cards/review" className="btn-gilt night-btn flex flex-col items-center gap-0.5 rounded px-5 py-3.5 text-center no-underline" style={{ background: C.gilt, color: C.night }}>
          <span style={{ fontWeight: 700, fontSize: 17 }}>Review {due} due card{due === 1 ? '' : 's'}</span>
          <span style={{ fontSize: 13.5 }}>About {minutesFor(due)} min, across your topics</span>
        </Link>
      ) : (
        <p className="m-0" style={{ fontFamily: F.read, fontSize: 16, lineHeight: 1.6, color: C.body }}>
          {started.length ? 'Nothing due right now. Pick a topic to learn new cards.' : 'Pick any topic to start. Cards you learn come back just before you’d forget them.'}
        </p>
      )}
      {streak > 1 && <p className="m-0 text-center" style={{ color: C.gold, fontSize: 14 }}>{streak} days in a row</p>}
      {PAPERS.map((p) => (
        <section key={p.id} className="flex flex-col gap-1.5">
          <h2 className="m-0 mt-2" style={{ fontFamily: F.inscr, fontSize: 10.5, fontWeight: 600, letterSpacing: '.22em', color: C.gilt }}>
            {p.title.toUpperCase()}
          </h2>
          {TOPICS.filter((t) => t.paper === p.id).map((t) => {
            const s = topicStats(t.id, states)
            const tdue = dueCards([t.id], states).length
            return (
              <Link key={t.id} to={`/app/cards/${t.id}`} className="night-btn flex flex-col gap-1.5 rounded border px-3 py-2.5 no-underline" style={{ borderColor: C.line, background: 'rgba(17,20,26,.75)', color: C.ivory }}>
                <span className="flex items-baseline justify-between gap-2">
                  <span style={{ fontSize: 15.5 }}>
                    {t.title} <span style={{ color: C.muted, fontSize: 11.5 }}>Y{t.year}</span>
                  </span>
                  <span style={{ color: tdue ? C.gold : C.muted, fontSize: 12.5, whiteSpace: 'nowrap' }}>
                    {tdue ? `${tdue} due` : `${s.known}/${s.total}`}
                  </span>
                </span>
                <span className="flex h-1 overflow-hidden rounded-full" style={{ background: 'rgba(194,161,94,.14)' }} aria-hidden>
                  <span style={{ width: `${(s.known / s.total) * 100}%`, background: C.gilt }} />
                  <span style={{ width: `${(s.learning / s.total) * 100}%`, background: 'rgba(194,161,94,.4)' }} />
                </span>
              </Link>
            )
          })}
        </section>
      ))}
    </NightPage>
  )
}

function Session({ topics, single, newLimit, sub }: { topics: string[]; single: boolean; newLimit: number; sub?: string }) {
  const navigate = useNavigate()
  // a single topic introduces more new cards at once: the student chose to practise it now
  const initial = useMemo(() => buildSession(topics, newLimit, sub), [topics, newLimit, sub])
  const [queue, setQueue] = useState<Card[]>(initial)
  const [shown, setShown] = useState(false)
  const [done, setDone] = useState({ knew: 0, missed: 0 })
  const card = queue[0]
  const total = initial.length

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!card || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLInputElement) return
      if (!shown && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault()
        setShown(true)
      } else if (shown && (e.key === '1' || e.key === 'ArrowLeft')) answer(false)
      else if (shown && (e.key === '2' || e.key === 'ArrowRight')) answer(true)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  function answer(knew: boolean) {
    if (!card) return
    rateCard(card.id, knew)
    setDone((d) => (knew ? { ...d, knew: d.knew + 1 } : { ...d, missed: d.missed + 1 }))
    setShown(false)
    setQueue((q) => {
      const rest = q.slice(1)
      if (knew) return rest
      // a missed card comes back a few cards later in this session
      const at = Math.min(3, rest.length)
      return [...rest.slice(0, at), card, ...rest.slice(at)]
    })
  }

  if (!total)
    return (
      <div className="flex flex-col items-center gap-4 pt-8 text-center">
        <p className="m-0" style={{ fontFamily: F.display, fontSize: 30, color: C.gold }}>All caught up.</p>
        <p className="m-0" style={{ fontFamily: F.read, fontSize: 16.5, lineHeight: 1.6, color: C.body }}>
          {single ? 'Every card in this topic is learnt for now. They’ll come back when they’re due.' : 'Nothing is due right now. Come back tomorrow, or learn new cards from a topic.'}
        </p>
        <Link to="/app/cards" className="btn-gilt night-btn mt-2 rounded px-6 py-3 no-underline" style={{ background: C.gilt, color: C.night, fontWeight: 600 }}>
          Back to all topics
        </Link>
      </div>
    )

  if (!card) {
    const streak = cardStreak()
    return (
      <div className="flex flex-col items-center gap-4 pt-6 text-center">
        <span style={{ fontFamily: F.inscr, fontSize: 10.5, fontWeight: 600, letterSpacing: '.26em', color: C.gilt }}>SESSION DONE</span>
        <p className="m-0" style={{ fontFamily: F.display, fontSize: 48, lineHeight: 1, color: C.gold }}>{total}</p>
        <p className="m-0" style={{ color: C.body }}>cards reviewed{done.missed ? `; ${done.missed} missed the first time, and practised again` : ''}.</p>
        {streak > 1 && <p className="m-0" style={{ color: C.gold }}>{streak} days in a row.</p>}
        {single && <TopicSummary topic={topics[0]} />}
        <div className="mt-2 flex w-full flex-col gap-2">
          {single && (
            <button type="button" onClick={() => window.location.reload()} className="btn-gilt night-btn min-h-[50px] rounded" style={{ background: C.gilt, color: C.night, fontWeight: 600 }}>
              Keep going on this topic
            </button>
          )}
          <button type="button" onClick={() => navigate('/app/cards')} className={single ? 'night-btn min-h-[48px] rounded border' : 'btn-gilt night-btn min-h-[50px] rounded'} style={single ? { borderColor: C.line, color: C.body } : { background: C.gilt, color: C.night, fontWeight: 600 }}>
            Back to all topics
          </button>
        </div>
      </div>
    )
  }

  const t = TOPICS.find((x) => x.id === card.topic)!
  const reviewed = done.knew + done.missed
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3" style={{ color: C.muted, fontSize: 13.5 }}>
        <span>
          {queue.length} to go · about {minutesFor(queue.length)} min
        </span>
      </div>
      <div className="h-1 overflow-hidden rounded-full" style={{ background: C.line }} aria-hidden>
        <div className="h-full" style={{ width: `${Math.min(100, (reviewed / (reviewed + queue.length)) * 100)}%`, background: C.gilt, transition: 'width .3s' }} />
      </div>

      <button
        type="button"
        onClick={() => setShown(true)}
        disabled={shown}
        aria-label={shown ? undefined : 'Show the answer'}
        className="panel-stone flex min-h-[260px] flex-col gap-4 rounded border p-5 text-left"
        style={{ background: 'rgba(17,20,26,.9)', borderColor: shown ? C.lineStrong : C.line, cursor: shown ? 'default' : 'pointer' }}
      >
        <span className="flex flex-wrap items-center gap-x-2" style={{ fontFamily: F.inscr, fontSize: 10, fontWeight: 600, letterSpacing: '.22em', color: C.gilt }}>
          {KIND_LABEL[card.kind].toUpperCase()}
          {(() => {
            const part = card.sub ? subtopicsFor(card.topic).find((x) => x.id === card.sub)?.title : undefined
            const label = single ? part : part ? `${t.title} · ${part}` : t.title
            return label ? <span style={{ color: C.muted, letterSpacing: '.12em' }}>· {label.toUpperCase()}</span> : null
          })()}
        </span>
        <span style={{ fontFamily: F.display, fontSize: 'clamp(21px, 5.4vw, 26px)', lineHeight: 1.25, color: C.ivory }}>{card.front}</span>
        {shown ? (
          <span className="night-enter border-t pt-4" style={{ borderColor: C.line, fontFamily: F.read, fontSize: 17, lineHeight: 1.6, color: C.body }}>
            {card.back}
          </span>
        ) : (
          <span className="mt-auto" style={{ color: C.muted, fontSize: 14 }}>
            Say or think your answer, then tap to check.
          </span>
        )}
      </button>

      {shown ? (
        <>
          <div className="flex gap-2">
            <button type="button" onClick={() => answer(false)} className="night-btn min-h-[52px] flex-1 rounded border" style={{ borderColor: 'rgba(224,122,98,.5)', color: C.ember, fontWeight: 600 }}>
              Didn’t know it
            </button>
            <button type="button" onClick={() => answer(true)} className="night-btn min-h-[52px] flex-1 rounded border" style={{ borderColor: 'rgba(127,196,166,.55)', color: C.sage, fontWeight: 600 }}>
              Knew it
            </button>
          </div>
          <div className="flex justify-center">
            <FeedbackButton quiet refId={card.id} kind="card" label="Report a mistake in this card" prompt="What’s wrong with this card?" />
          </div>
        </>
      ) : (
        <button type="button" onClick={() => setShown(true)} className="btn-gilt night-btn min-h-[52px] rounded" style={{ background: C.gilt, color: C.night, fontWeight: 600 }}>
          Show the answer
        </button>
      )}
    </div>
  )
}

function TopicSummary({ topic }: { topic: string }) {
  const s = topicStats(topic)
  return (
    <p className="m-0" style={{ color: C.muted, fontSize: 14.5 }}>
      This topic: {s.known} of {s.total} known, {s.learning} still learning.
    </p>
  )
}

/** A topic’s subtopics, each with its own deck and progress. */
function TopicDeck({ topic }: { topic: string }) {
  const states = useMemo(loadCardStates, [])
  const subs = subtopicsFor(topic)
  const all = cardsFor(topic)
  const total = statsFor(all, states)
  const due = dueCards([topic], states).length
  return (
    <>
      <div className="flex flex-col gap-1">
        <p className="m-0" style={{ color: C.body, fontSize: 15 }}>
          {all.length} cards{subs.length ? ` in ${subs.length} parts` : ''} · {total.known} known
        </p>
      </div>
      <Link to={`/app/cards/${topic}/all`} className="btn-gilt night-btn rounded px-5 py-3 text-center no-underline" style={{ background: C.gilt, color: C.night, fontWeight: 600 }}>
        {due ? `Study the whole topic (${due} due)` : 'Study the whole topic'}
      </Link>
      {subs.length > 0 && (
        <h2 className="m-0 mt-2" style={{ fontFamily: F.inscr, fontSize: 10.5, fontWeight: 600, letterSpacing: '.22em', color: C.gilt }}>
          OR ONE PART AT A TIME
        </h2>
      )}
      {subs.map((s, i) => {
        const cards = all.filter((c) => c.sub === s.id)
        const st = statsFor(cards, states)
        return (
          <Link key={s.id} to={`/app/cards/${topic}/${s.id}`} className="night-btn flex flex-col gap-1.5 rounded border px-3 py-3 no-underline" style={{ borderColor: C.line, background: 'rgba(17,20,26,.75)', color: C.ivory }}>
            <span className="flex items-baseline justify-between gap-2">
              <span style={{ fontSize: 15.5 }}>
                <span style={{ color: C.gilt, fontFamily: F.display }}>{i + 1}.</span> {s.title}
              </span>
              <span style={{ color: C.muted, fontSize: 12.5, whiteSpace: 'nowrap' }}>
                {st.known}/{st.total}
              </span>
            </span>
            <span className="flex h-1 overflow-hidden rounded-full" style={{ background: 'rgba(194,161,94,.14)' }} aria-hidden>
              <span style={{ width: `${(st.known / st.total) * 100}%`, background: C.gilt }} />
              <span style={{ width: `${(st.learning / st.total) * 100}%`, background: 'rgba(194,161,94,.4)' }} />
            </span>
          </Link>
        )
      })}
      <CardList cards={all} subs={subs} states={states} />
    </>
  )
}

/** Every card in the topic, front and back, to scroll through like a list of terms. */
function CardList({ cards, subs, states }: { cards: Card[]; subs: { id: string; title: string }[]; states: Record<string, { box: number }> }) {
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState<Set<string>>(new Set())
  const groups = subs.length ? subs.map((s) => ({ title: s.title, cards: cards.filter((c) => c.sub === s.id) })) : [{ title: '', cards }]
  return (
    <section className="mt-4 flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <h2 className="m-0" style={{ fontFamily: F.inscr, fontSize: 10.5, fontWeight: 600, letterSpacing: '.22em', color: C.gilt }}>
          ALL {cards.length} CARDS
        </h2>
        <button
          type="button"
          onClick={() => {
            setHidden((h) => !h)
            setOpen(new Set())
          }}
          className="night-btn rounded-full border px-3 py-1.5"
          style={{ borderColor: C.line, color: C.body, fontSize: 13 }}
        >
          {hidden ? 'Show answers' : 'Hide answers'}
        </button>
      </div>
      {hidden && <p className="m-0" style={{ color: C.muted, fontSize: 13.5 }}>Tap a card to reveal its answer.</p>}
      {groups.map((g) => (
        <div key={g.title || 'all'} className="flex flex-col gap-2">
          {g.title && <h3 className="m-0 mt-2" style={{ fontFamily: F.display, fontWeight: 400, fontSize: 19, color: C.ivory }}>{g.title}</h3>}
          {g.cards.map((c) => {
            const show = !hidden || open.has(c.id)
            const known = (states[c.id]?.box ?? 0) >= KNOWN_BOX
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => hidden && setOpen((o) => new Set(o).add(c.id))}
                className="flex flex-col gap-1.5 rounded border p-3 text-left"
                style={{ borderColor: C.line, background: 'rgba(17,20,26,.8)', cursor: hidden && !show ? 'pointer' : 'default' }}
              >
                <span className="flex items-start justify-between gap-2">
                  <span style={{ color: C.ivory, fontSize: 15.5, fontWeight: 600, lineHeight: 1.35 }}>{c.front}</span>
                  {known && <span aria-label="known" style={{ color: C.sage, fontSize: 13 }}>✓</span>}
                </span>
                {show ? (
                  <span style={{ fontFamily: F.read, color: C.body, fontSize: 15, lineHeight: 1.55 }}>{c.back}</span>
                ) : (
                  <span style={{ color: C.muted, fontSize: 13 }}>Tap to show</span>
                )}
              </button>
            )
          })}
        </div>
      ))}
    </section>
  )
}
