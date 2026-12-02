import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { NightPage } from '../night/NightPage'
import { NIGHT as C, NIGHT_FONT as F } from '../night/theme'
import { FeedbackButton } from '../night/Feedback'
import { TopicPicker } from '../night/TopicPicker'
import { KIND_LABEL, type Card } from '../data/cards'
import { TOPICS } from '../data/syllabus'
import { buildSession, minutesFor, studyTopicIds, topicStats } from '../lib/review'
import { cardStreak, loadStudyTopics, loadYear, rateCard, saveStudyTopics } from '../lib/storage'

/**
 * Flashcards with spaced repetition. /app/cards reviews everything due across
 * the topics you study; /app/cards/:topic practises one topic.
 */
export function Cards() {
  const { topic: tid } = useParams()
  const topic = tid ? TOPICS.find((t) => t.id === tid) : undefined
  const [choosing, setChoosing] = useState(!tid && loadStudyTopics() === null)

  if (choosing)
    return (
      <NightPage title="Flashcards" eyebrow="YOUR TOPICS" back="/app">
        <ChooseTopics onDone={() => setChoosing(false)} />
      </NightPage>
    )

  return (
    <NightPage title={topic ? topic.title : 'Flashcards'} eyebrow={topic ? 'FLASHCARDS · THIS TOPIC' : 'TODAY’S REVIEW'} back={topic ? `/app/course/${topic.id}` : '/app'} backLabel={topic ? 'Back to the topic' : 'Back to the hill'}>
      <Session key={tid ?? 'all'} topics={topic ? [topic.id] : studyTopicIds()} single={!!topic} onChangeTopics={topic ? undefined : () => setChoosing(true)} />
    </NightPage>
  )
}

function ChooseTopics({ onDone }: { onDone: () => void }) {
  const year = loadYear() ?? 12
  const [chosen, setChosen] = useState<string[]>(() => studyTopicIds())
  return (
    <>
      <p className="m-0" style={{ fontFamily: F.read, fontSize: 16.5, lineHeight: 1.6, color: C.body }}>
        Which topics have you covered in class? You’ll learn cards from these, a few new ones each day, and see each card again just before you would forget it.
      </p>
      <TopicPicker year={year} chosen={chosen} onChange={setChosen} />
      <button
        type="button"
        disabled={!chosen.length}
        onClick={() => {
          saveStudyTopics(chosen)
          onDone()
        }}
        className="btn-gilt night-btn sticky bottom-3 min-h-[50px] rounded"
        style={{ background: C.gilt, color: C.night, fontWeight: 600, opacity: chosen.length ? 1 : 0.5 }}
      >
        {chosen.length ? `Learn these ${chosen.length} topics` : 'Choose at least one topic'}
      </button>
    </>
  )
}

function Session({ topics, single, onChangeTopics }: { topics: string[]; single: boolean; onChangeTopics?: () => void }) {
  const navigate = useNavigate()
  // a single topic introduces more new cards at once: the student chose to practise it now
  const initial = useMemo(() => buildSession(topics, single ? 20 : undefined), [topics, single])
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
          {single ? 'Every card in this topic is learnt for now. They’ll come back when they’re due.' : 'Nothing is due today on your topics. Come back tomorrow, or practise a single topic.'}
        </p>
        {onChangeTopics && (
          <button type="button" onClick={onChangeTopics} className="night-btn underline" style={{ color: C.muted, background: 'none' }}>
            Change your topics
          </button>
        )}
        <Link to="/app" className="btn-gilt night-btn mt-2 rounded px-6 py-3 no-underline" style={{ background: C.gilt, color: C.night, fontWeight: 600 }}>
          Back to the hill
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
          <button type="button" onClick={() => navigate('/app')} className="btn-gilt night-btn min-h-[50px] rounded" style={{ background: C.gilt, color: C.night, fontWeight: 600 }}>
            Back to the hill
          </button>
          {single && (
            <Link to={`/app/course/${topics[0]}`} className="night-btn min-h-[48px] rounded border py-3 text-center no-underline" style={{ borderColor: C.line, color: C.body }}>
              Back to the topic
            </Link>
          )}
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
        {onChangeTopics && (
          <button type="button" onClick={onChangeTopics} className="night-btn underline" style={{ color: C.muted, background: 'none', fontSize: 13.5 }}>
            Your topics
          </button>
        )}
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
          {!single && <span style={{ color: C.muted, letterSpacing: '.12em' }}>· {t.title.toUpperCase()}</span>}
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
