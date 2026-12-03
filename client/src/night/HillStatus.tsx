import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { NIGHT as C } from './theme'
import { chooseFocus } from '../screens/Today'
import { dueCards, startedTopicIds } from '../lib/review'
import { loadCardStates } from '../lib/storage'

/** One quiet line on the hill: cards due and the topic to focus on, each a tap away. */
export function HillStatus() {
  const info = useMemo(() => {
    const states = loadCardStates()
    const started = startedTopicIds(states)
    return { due: dueCards(started, states).length, started: started.length, focus: started.length ? chooseFocus(started) : null }
  }, [])
  const chip = 'night-btn flex min-h-[36px] items-center rounded-full border px-3 no-underline whitespace-nowrap'
  const style = { borderColor: 'rgba(194,161,94,.5)', background: 'rgba(11,13,17,.65)', color: C.ivory, fontSize: 13.5 }
  return (
    <div className="pointer-events-auto relative z-[2] flex flex-wrap gap-2 px-5 pt-2" style={{ paddingLeft: 'max(20px, env(safe-area-inset-left))' }}>
      <Link to={info.due ? '/app/cards/review' : '/app/cards'} className={chip} style={style}>
        {info.due ? `${info.due} card${info.due === 1 ? '' : 's'} due` : info.started ? 'No cards due' : 'Start the flashcards'}
      </Link>
      {info.focus && (
        <Link to={info.focus.action.to} className={chip} style={style}>
          Focus: {info.focus.topic.title}
        </Link>
      )}
    </div>
  )
}
