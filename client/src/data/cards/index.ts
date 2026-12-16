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
import { SPEC_CARDS } from './sub/specExtras'
import { UPGRADES } from '../guide/deep'
import type { RawCard } from './types'

export type { Card, CardKind } from './types'
export type { Subtopic } from './sub/types'

/** Detailed decks by subtopic, which replace a topic’s flat deck. */
const BASE_SUBDECKS: Record<string, Subtopic[]> = {
  ...PHILOSOPHY_SUBDECKS,
  ...PHILOSOPHY2_SUBDECKS,
  ...PHILOSOPHY3_SUBDECKS,
  ...PHILOSOPHY13_SUBDECKS,
  ...ETHICS_SUBDECKS,
  ...ETHICS2_SUBDECKS,
  ...CHRISTIANITY_SUBDECKS,
  ...CHRISTIANITY13_SUBDECKS,
}

/** Generic cards with no single checkable answer, dropped once a topic has precise debate decks. */
const VAGUE = /^(an? |another )?(strength|weakness)( of| for)\b|^a line you could argue/i

/** A rebuilt topic’s extra decks: its quotations, then one deck per debate. */
function upgradeDecks(topic: string): Subtopic[] {
  const u = UPGRADES[topic]
  if (!u) return []
  const quotes: RawCard[] = u.quotes.map(([use, quote, source]) => ['quote', `Who, and where? ${quote}`, `${source}. Use it for: ${use.charAt(0).toLowerCase()}${use.slice(1)}.`])
  return [
    { id: 'quotes', title: 'Quotations and evidence', cards: quotes },
    ...u.deep.map((d) => ({ id: d.id, title: `Debate: ${d.deck}`, cards: d.cards })),
  ]
}

/** Detailed decks by subtopic, with the specification's extra items added to each part. */
export const SUBDECKS: Record<string, Subtopic[]> = Object.fromEntries(
  Object.entries(BASE_SUBDECKS).map(([topic, subs]) => [
    topic,
    [
      ...subs.map((s) => ({
        ...s,
        cards: [...s.cards, ...(SPEC_CARDS[topic]?.[s.id] ?? [])].filter(([, front]) => !(topic in UPGRADES && VAGUE.test(front))),
      })),
      ...upgradeDecks(topic),
    ],
  ]),
)

const SUB_CARDS: Card[] = Object.entries(SUBDECKS).flatMap(([topic, subs]) =>
  subs.flatMap((s) => deck(topic, s.cards).map((c) => ({ ...c, sub: s.id }))),
)
export { KIND_LABEL } from './types'

/** Every flashcard, in course order. */
export const CARDS: Card[] = [
  ...SUB_CARDS,
]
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
