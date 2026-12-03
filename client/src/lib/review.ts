import { CARDS, type Card } from '../data/cards'
import { TOPICS, type PaperId } from '../data/syllabus'
import { KNOWN_BOX, dayString, loadCardStates, type CardState } from './storage'

/** New cards introduced per session, so a first session is never overwhelming. */
export const NEW_PER_SESSION = 12

/** Every topic on the course: nothing is hidden by year. */
export function studyTopicIds(): string[] {
  return TOPICS.map((t) => t.id)
}

/** Topics the student has started: at least one card seen. */
export function startedTopicIds(states = loadCardStates()): string[] {
  const seen = new Set(Object.keys(states).map((id) => id.split(':')[0]))
  return TOPICS.filter((t) => seen.has(t.id)).map((t) => t.id)
}

export function dueCards(topics: string[], states = loadCardStates()): Card[] {
  const today = dayString()
  return CARDS.filter((c) => topics.includes(c.topic) && states[c.id] && states[c.id].due <= today).sort((a, b) =>
    states[a.id].due.localeCompare(states[b.id].due),
  )
}

export function newCards(topics: string[], states = loadCardStates()): Card[] {
  return CARDS.filter((c) => topics.includes(c.topic) && !states[c.id])
}

/** A session: everything due, then a handful of new cards. */
export function buildSession(topics: string[], newLimit = NEW_PER_SESSION, sub?: string): Card[] {
  const states = loadCardStates()
  const keep = (c: Card) => !sub || c.sub === sub
  return [...dueCards(topics, states).filter(keep), ...newCards(topics, states).filter(keep).slice(0, newLimit)]
}

export interface DeckStats {
  total: number
  known: number
  learning: number
  unseen: number
}

export function statsFor(cards: Card[], states: Record<string, CardState> = loadCardStates()): DeckStats {
  let known = 0, learning = 0
  for (const c of cards) {
    const s = states[c.id]
    if (!s) continue
    if (s.box >= KNOWN_BOX) known++
    else learning++
  }
  return { total: cards.length, known, learning, unseen: cards.length - known - learning }
}

export function topicStats(topic: string, states = loadCardStates()): DeckStats {
  return statsFor(CARDS.filter((c) => c.topic === topic), states)
}

export function paperStats(paper: PaperId, topics: string[], states = loadCardStates()): DeckStats {
  const ids = TOPICS.filter((t) => t.paper === paper && topics.includes(t.id)).map((t) => t.id)
  return statsFor(CARDS.filter((c) => ids.includes(c.topic)), states)
}

/** Roughly how long a set of cards takes, in minutes. */
export function minutesFor(n: number): number {
  return Math.max(1, Math.round((n * 12) / 60))
}
