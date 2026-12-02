import { useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { NIGHT as C, NIGHT_FONT as F } from './theme'
import { NightSky } from './NightSky'
import { Welcome, chooseFocus } from '../screens/Today'
import { dueCards, newCards, NEW_PER_SESSION, studyTopicIds } from '../lib/review'
import { loadCardStates, loadYear } from '../lib/storage'

/**
 * One quiet line on the hill: cards due and the topic to focus on, each a
 * tap away. On a first visit, the welcome (year and topics) comes first.
 */
export function HillStatus() {
  const [year, setYear] = useState(loadYear)
  const info = useMemo(() => {
    if (!year) return null
    const topics = studyTopicIds()
    const states = loadCardStates()
    const due = dueCards(topics, states).length
    const fresh = Math.min(NEW_PER_SESSION, newCards(topics, states).length)
    return { due, fresh, focus: chooseFocus(topics) }
  }, [year])

  if (!year)
    return createPortal(
      <div className="fixed inset-0 z-[70] flex flex-col overflow-y-auto" style={{ background: C.night, color: C.ivory, fontFamily: F.ui }}>
        <NightSky />
        <div className="night-enter relative mx-auto flex w-full max-w-[560px] flex-col gap-4 px-5 pb-12 pt-10">
          <Welcome onDone={(y) => setYear(y)} />
        </div>
      </div>,
      document.body,
    )

  if (!info) return null
  const chip = 'night-btn flex min-h-[36px] items-center rounded-full border px-3 no-underline whitespace-nowrap'
  return (
    <div className="pointer-events-auto relative z-[2] flex flex-wrap gap-2 px-5 pt-2" style={{ paddingLeft: 'max(20px, env(safe-area-inset-left))' }}>
      <Link to="/app/cards" className={chip} style={{ borderColor: 'rgba(194,161,94,.5)', background: 'rgba(11,13,17,.65)', color: C.ivory, fontSize: 13.5 }}>
        {info.due ? `${info.due} card${info.due === 1 ? '' : 's'} due` : info.fresh ? `${info.fresh} new cards` : 'Cards done for today'}
      </Link>
      {info.focus && (
        <Link to={info.focus.action.to} className={chip} style={{ borderColor: 'rgba(194,161,94,.5)', background: 'rgba(11,13,17,.65)', color: C.ivory, fontSize: 13.5 }}>
          Focus: {info.focus.topic.title}
        </Link>
      )}
    </div>
  )
}
