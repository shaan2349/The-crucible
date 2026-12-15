import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronRight } from '../night/icons'
import { NIGHT as C, NIGHT_FONT as F } from '../night/theme'
import { NightPage, Panel } from '../night/NightPage'
import { FeedbackButton } from '../night/Feedback'
import { AccountPanel } from '../night/AccountPanel'
import { HABITS } from '../data/drills'
import { EXAM_QUESTIONS } from '../data/examQuestions'
import { PAPERS, TOPICS } from '../data/syllabus'
import { paperStats, studyTopicIds } from '../lib/review'
import { cardStreak, habitScores, levelForTotal, loadAttempts, loadCardStates, loadCoachLog, loadDefences, loadMockResults, loadNotesRead } from '../lib/storage'

/** Your progress: an honest picture of where your revision stands, paper by paper. */
export function Profile() {
  const navigate = useNavigate()
  // progress arriving from the account (another device) redraws the page
  const [version, setVersion] = useState(0)
  useEffect(() => {
    const on = () => setVersion((v) => v + 1)
    window.addEventListener('crucible:synced', on)
    return () => window.removeEventListener('crucible:synced', on)
  }, [])
  const s = useMemo(() => {
    const states = loadCardStates()
    const attempts = loadAttempts().filter((a) => a.mode === 'essay')
    const coach = loadCoachLog()
    return {
      states,
      streak: cardStreak(),
      notes: loadNotesRead().length,
      essays: attempts,
      paragraphs: coach.filter((e) => e.drill === 'paragraph').length,
      drills: coach.length,
      defences: loadDefences().length,
      mocks: loadMockResults(),
      habits: habitScores(),
    }
  }, [version])
  const topics = studyTopicIds()
  const recent = s.essays.slice(-5)
  const avg = recent.length ? Math.round(recent.reduce((n, a) => n + a.marking.total, 0) / recent.length) : null

  return (
    <NightPage title="Your progress" eyebrow="WHERE YOUR REVISION STANDS" back="/app" backLabel="Back to the hill">
      <div className="grid grid-cols-3 gap-2">
        {(
          [
            ['Day streak', s.streak],
            ['Notes read', `${s.notes}/${TOPICS.length}`],
            ['Essays marked', s.essays.length],
            ['Drills done', s.drills],
            ['Judgements defended', s.defences],
            ['Mock papers', s.mocks.length],
          ] as [string, string | number][]
        ).map(([label, n]) => (
          <div key={label} className="panel-stone flex flex-col items-center gap-1 rounded px-1 py-3 text-center" style={{ background: 'rgba(17,20,26,.85)', border: `1px solid ${C.line}` }}>
            <span style={{ fontFamily: F.display, fontSize: 26, lineHeight: 1, color: C.ivory }}>{n}</span>
            <span style={{ fontFamily: F.inscr, fontSize: 8.5, fontWeight: 600, letterSpacing: '.14em', color: C.gilt }}>{label.toUpperCase()}</span>
          </div>
        ))}
      </div>

      <AccountPanel />

      <Panel label="EACH PAPER">
        {PAPERS.map((p) => {
          const c = paperStats(p.id, topics, s.states)
          const qids = new Set(EXAM_QUESTIONS.filter((q) => TOPICS.find((t) => t.id === q.topic)?.paper === p.id).map((q) => q.id))
          const es = s.essays.filter((a) => qids.has(a.questionId))
          const last3 = es.slice(-3)
          const level = last3.length ? levelForTotal(Math.round(last3.reduce((n, a) => n + a.marking.total, 0) / last3.length)) : 0
          return (
            <div key={p.id} className="flex flex-col gap-1.5">
              <div className="flex items-baseline justify-between gap-3">
                <span style={{ fontSize: 15, color: C.ivory }}>{p.title}</span>
                <span style={{ color: C.muted, fontSize: 12.5, whiteSpace: 'nowrap' }}>{level ? `essays at Level ${level}` : 'no essays yet'}</span>
              </div>
              <div className="flex h-1.5 overflow-hidden rounded-full" style={{ background: 'rgba(194,161,94,.14)' }} aria-hidden>
                <div style={{ width: `${(c.known / c.total) * 100}%`, background: C.gilt }} />
                <div style={{ width: `${(c.learning / c.total) * 100}%`, background: 'rgba(194,161,94,.4)' }} />
              </div>
              <span style={{ color: C.muted, fontSize: 12.5 }}>
                {c.known} of {c.total} cards known{c.learning ? `, ${c.learning} learning` : ''}
              </span>
            </div>
          )
        })}
      </Panel>

      <Panel label="ESSAYS">
        {s.essays.length ? (
          <>
            <p className="m-0" style={{ color: C.body, fontSize: 15 }}>
              Average of your last {recent.length}: <b style={{ color: C.gold }}>{avg}/40</b>, about Level {levelForTotal(avg ?? 0)}.
            </p>
            <ul className="m-0 flex flex-col gap-1.5 p-0" style={{ listStyle: 'none' }}>
              {s.essays
                .slice(-5)
                .reverse()
                .map((a) => {
                  const q = EXAM_QUESTIONS.find((x) => x.id === a.questionId)
                  return (
                    <li key={a.at}>
                      <Link to={`/app/academy/${a.questionId}`} className="flex items-baseline justify-between gap-3 no-underline" style={{ color: C.body, fontSize: 14 }}>
                        <span className="line-clamp-1">{q?.text ?? a.questionId}</span>
                        <span style={{ color: C.gold, whiteSpace: 'nowrap' }}>{a.marking.total}/40</span>
                      </Link>
                    </li>
                  )
                })}
            </ul>
          </>
        ) : (
          <p className="m-0" style={{ color: C.muted, fontSize: 14.5 }}>
            No marked essays yet. Practice has short drills to build up to one.
          </p>
        )}
      </Panel>

      {s.habits && (
        <Panel label="YOUR ESSAY HABITS">
          {HABITS.map((h) => {
            const v = s.habits![h.id] ?? 0
            return (
              <div key={h.id} className="flex items-center justify-between gap-3" style={{ fontSize: 14.5 }}>
                <span style={{ color: C.body }}>{h.name}</span>
                <span style={{ color: v >= 1.5 ? C.sage : v >= 0.8 ? C.gold : C.ember, fontSize: 13, whiteSpace: 'nowrap' }}>{v >= 1.5 ? 'strong' : v >= 0.8 ? 'developing' : 'work on this'}</span>
              </div>
            )
          })}
          <span style={{ color: C.muted, fontSize: 12.5 }}>From your last {Math.min(10, s.paragraphs)} coached paragraphs.</span>
        </Panel>
      )}

      {s.mocks.length > 0 && (
        <Panel label="MOCK PAPERS">
          {s.mocks
            .slice()
            .reverse()
            .map((m) => (
              <div key={m.at} className="flex items-baseline justify-between gap-3" style={{ fontSize: 14.5 }}>
                <span style={{ color: C.body }}>
                  {PAPERS.find((p) => p.id === m.paper)?.title}{' '}
                  <span style={{ color: C.muted, fontSize: 12.5 }}>· {new Date(m.at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span>
                </span>
                <span style={{ color: C.gold }}>{m.total}/120</span>
              </div>
            ))}
        </Panel>
      )}

      <button type="button" onClick={() => navigate('/app/settings')} className="panel-stone night-btn flex min-h-[56px] w-full items-center justify-between rounded px-4" style={{ background: 'rgba(17,20,26,.85)', border: `1px solid ${C.lineStrong}` }}>
        <span className="flex flex-col items-start">
          <span style={{ fontFamily: F.display, fontSize: 18 }}>Settings</span>
          <span style={{ fontSize: 13, color: C.muted }}>How the thinkers speak, voice, motion, your data</span>
        </span>
        <ChevronRight className="h-5 w-5" style={{ color: C.gilt }} />
      </button>
      <div className="flex flex-wrap items-center justify-center gap-4" style={{ fontSize: 13.5 }}>
        <FeedbackButton />
        <Link to="/app/review" style={{ color: C.muted }}>
          For teachers
        </Link>
      </div>
    </NightPage>
  )
}
