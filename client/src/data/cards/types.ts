export type CardKind = 'term' | 'who' | 'quote' | 'argument' | 'debate' | 'text'

/** One flashcard: a prompt on the front, the answer on the back. */
export interface Card {
  id: string
  topic: string
  kind: CardKind
  front: string
  back: string
  /** the subtopic this card belongs to, for topics with subtopic decks */
  sub?: string
}

export const KIND_LABEL: Record<CardKind, string> = {
  term: 'Key term',
  who: 'Who said it',
  quote: 'Quotation',
  argument: 'Argument and reply',
  debate: 'Exam debate',
  text: 'Set text',
}

export type RawCard = [CardKind, string, string]

/** A short stable id from the card's front, so a card keeps its progress when others are added or reordered. */
function hash(s: string): string {
  let h = 5381
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0
  return (h >>> 0).toString(36)
}

export function deck(topic: string, raws: RawCard[]): Card[] {
  return raws.map(([kind, front, back]) => ({ id: `${topic}:${hash(front)}`, topic, kind, front, back }))
}
