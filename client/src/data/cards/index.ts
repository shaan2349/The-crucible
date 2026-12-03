import { TOPICS } from '../syllabus'
import { deck, type Card } from './types'
import { PHILOSOPHY_SUBDECKS } from './sub/philosophy'
import { PHILOSOPHY2_SUBDECKS } from './sub/philosophy2'
import { PHILOSOPHY3_SUBDECKS } from './sub/philosophy3'
import { PHILOSOPHY13_SUBDECKS } from './sub/philosophy13'
import { ETHICS_SUBDECKS } from './sub/ethics'
import { ETHICS2_SUBDECKS } from './sub/ethics2'
import { CHRISTIANITY_SUBDECKS } from './sub/christianity'
import { CHRISTIANITY13_SUBDECKS } from './sub/christianity13'
import type { Subtopic } from './sub/types'
import { PHILOSOPHY12_CARDS } from './philosophy12'
import { ETHICS12_CARDS } from './ethics12'
import { CHRISTIANITY12_CARDS } from './christianity12'
import { YEAR13_CARDS } from './year13'
import { MORE_PHILOSOPHY_CARDS } from './morePhilosophy'
import { MORE_ETHICS_CARDS } from './moreEthics'
import { MORE_CHRISTIANITY_CARDS } from './moreChristianity'
import { TOP_UP_CARDS } from './topUp'

export type { Card, CardKind } from './types'
export type { Subtopic } from './sub/types'

/** Detailed decks by subtopic, which replace a topic’s flat deck. */
export const SUBDECKS: Record<string, Subtopic[]> = {
  ...PHILOSOPHY_SUBDECKS,
  ...PHILOSOPHY2_SUBDECKS,
  ...PHILOSOPHY3_SUBDECKS,
  ...PHILOSOPHY13_SUBDECKS,
  ...ETHICS_SUBDECKS,
  ...ETHICS2_SUBDECKS,
  ...CHRISTIANITY_SUBDECKS,
  ...CHRISTIANITY13_SUBDECKS,
}

const SUB_CARDS: Card[] = Object.entries(SUBDECKS).flatMap(([topic, subs]) =>
  subs.flatMap((s) => deck(topic, s.cards).map((c) => ({ ...c, sub: s.id }))),
)
export { KIND_LABEL } from './types'

/** Every flashcard, in course order. */
export const CARDS: Card[] = [
  ...SUB_CARDS,
  ...PHILOSOPHY12_CARDS,
  ...ETHICS12_CARDS,
  ...CHRISTIANITY12_CARDS,
  ...YEAR13_CARDS,
  ...MORE_PHILOSOPHY_CARDS,
  ...MORE_ETHICS_CARDS,
  ...MORE_CHRISTIANITY_CARDS,
  ...TOP_UP_CARDS,
]
  // topics with subtopic decks use only those cards
  .filter((c) => !SUBDECKS[c.topic] || c.sub)
  // a card whose front repeats an earlier one is dropped, keeping the first
  .filter(((seen) => (c: Card) => !seen.has(c.id) && !!seen.add(c.id))(new Set<string>()))
  .sort((a, b) => TOPICS.findIndex((t) => t.id === a.topic) - TOPICS.findIndex((t) => t.id === b.topic))

export const CARD_BY_ID = new Map(CARDS.map((c) => [c.id, c]))

export function cardsFor(topic: string): Card[] {
  return CARDS.filter((c) => c.topic === topic)
}

export function subtopicsFor(topic: string): Subtopic[] {
  return SUBDECKS[topic] ?? []
}
