import { TOPICS, type Topic } from '../data/syllabus'
import { questionsFor } from '../data/examQuestions'
import { paragraphTaskFor } from '../data/drills'
import { minutesFor, topicStats } from './review'
import { loadAttempts, loadCardStates, loadCoachLog, loadNotesRead } from './storage'

export interface Focus {
  topic: Topic
  why: string
  action: { label: string; to: string; note: string }
}

/**
 * The topic most in need of work among those started, and the single best
 * next step on it: read the notes, learn the cards, write a coached
 * paragraph, plan an answer, then write timed essays.
 */
export function chooseFocus(topics: string[]): Focus | null {
  const states = loadCardStates()
  const read = loadNotesRead()
  const attempts = loadAttempts()
  const candidates = TOPICS.filter((t) => topics.includes(t.id))
  if (!candidates.length) return null
  const ratio = (t: Topic) => {
    const s = topicStats(t.id, states)
    return s.total ? s.known / s.total : 1
  }
  // the weakest topic by cards known; ties go to the earlier topic on the course
  const topic = [...candidates].sort((a, b) => ratio(a) - ratio(b))[0]
  const s = topicStats(topic.id, states)
  const qs = questionsFor(topic.id)
  const essays = attempts.filter((a) => qs.some((q) => q.id === a.questionId))
  if (!read.includes(topic.id))
    return { topic, why: 'You haven’t read the notes yet.', action: { label: 'Read the notes', to: `/app/course/${topic.id}`, note: 'About 15 minutes' } }
  if (s.known < Math.ceil(s.total * 0.7))
    return { topic, why: `${s.known} of ${s.total} cards known.`, action: { label: 'Learn its flashcards', to: `/app/cards/${topic.id}`, note: `About ${minutesFor(Math.min(20, s.total - s.known))} minutes` } }
  const para = paragraphTaskFor(topic.id)
  const coached = loadCoachLog().some((e) => e.drill === 'paragraph' && e.topic === topic.id)
  if (para && !coached)
    return { topic, why: 'You know the content. Now use it in an argument.', action: { label: 'Write a coached paragraph', to: `/app/coach/paragraph/${para.id}`, note: 'About 15 minutes, with a rewrite' } }
  if (!essays.length && qs[0])
    return { topic, why: 'Now shape a whole argument.', action: { label: 'Plan a 40-mark answer', to: `/app/academy/${qs[0].id}?mode=plan`, note: 'About 10 minutes' } }
  const best = Math.max(0, ...essays.map((a) => a.marking.total))
  const q = qs.find((x) => !essays.some((a) => a.questionId === x.id)) ?? qs[0]
  return { topic, why: best ? `Your best essay so far: ${best}/40.` : 'Keep the knowledge fresh and push the argument.', action: { label: 'Write a timed essay', to: `/app/academy/${q.id}`, note: '40 minutes, as in the exam' } }
}
