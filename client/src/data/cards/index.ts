import { TOPICS } from '../syllabus'
import type { Card } from './types'
import { PHILOSOPHY12_CARDS } from './philosophy12'
import { ETHICS12_CARDS } from './ethics12'
import { CHRISTIANITY12_CARDS } from './christianity12'
import { YEAR13_CARDS } from './year13'

export type { Card, CardKind } from './types'
export { KIND_LABEL } from './types'

/** Every flashcard, in course order. */
export const CARDS: Card[] = [...PHILOSOPHY12_CARDS, ...ETHICS12_CARDS, ...CHRISTIANITY12_CARDS, ...YEAR13_CARDS].sort(
  (a, b) => TOPICS.findIndex((t) => t.id === a.topic) - TOPICS.findIndex((t) => t.id === b.topic),
)

export const CARD_BY_ID = new Map(CARDS.map((c) => [c.id, c]))

export function cardsFor(topic: string): Card[] {
  return CARDS.filter((c) => c.topic === topic)
}
