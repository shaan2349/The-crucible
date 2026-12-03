import { TOPICS } from '../syllabus'
import type { Card } from './types'
import { PHILOSOPHY12_CARDS } from './philosophy12'
import { ETHICS12_CARDS } from './ethics12'
import { CHRISTIANITY12_CARDS } from './christianity12'
import { YEAR13_CARDS } from './year13'
import { MORE_PHILOSOPHY_CARDS } from './morePhilosophy'
import { MORE_ETHICS_CARDS } from './moreEthics'
import { MORE_CHRISTIANITY_CARDS } from './moreChristianity'
import { TOP_UP_CARDS } from './topUp'

export type { Card, CardKind } from './types'
export { KIND_LABEL } from './types'

/** Every flashcard, in course order. */
export const CARDS: Card[] = [
  ...PHILOSOPHY12_CARDS,
  ...ETHICS12_CARDS,
  ...CHRISTIANITY12_CARDS,
  ...YEAR13_CARDS,
  ...MORE_PHILOSOPHY_CARDS,
  ...MORE_ETHICS_CARDS,
  ...MORE_CHRISTIANITY_CARDS,
  ...TOP_UP_CARDS,
]
  // a card whose front repeats an earlier one is dropped, keeping the first
  .filter((c, i, all) => all.findIndex((x) => x.id === c.id) === i)
  .sort((a, b) => TOPICS.findIndex((t) => t.id === a.topic) - TOPICS.findIndex((t) => t.id === b.topic))

export const CARD_BY_ID = new Map(CARDS.map((c) => [c.id, c]))

export function cardsFor(topic: string): Card[] {
  return CARDS.filter((c) => c.topic === topic)
}
