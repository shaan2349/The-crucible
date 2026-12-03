import type { RawCard } from '../types'

/** A subtopic of a topic, following the specification, with its own deck. */
export interface Subtopic {
  id: string
  title: string
  cards: RawCard[]
}
