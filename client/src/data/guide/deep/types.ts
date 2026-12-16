import type { Block, DeepDebate, Guide } from '../types'
import type { RawCard } from '../../cards/types'

/** One debate argued in depth, with everything built from it: its drill and its flashcard deck. */
export interface UpgradeDebate extends Omit<DeepDebate, 'drill'> {
  /** short name for the flashcard deck, e.g. “guilt” */
  deck: string
  /** shown before the student writes the paragraph */
  hint: string
  /** a top-band (Level 6) paragraph answering asked[0] */
  model: string
  /** why that paragraph reaches the top band */
  why: string[]
  /** precise cards for this debate: one checkable answer each */
  cards: RawCard[]
}

/**
 * The debate-first rebuild of a topic, layered onto its existing guide: an
 * exam section first, the existing knowledge sections, a quotations table,
 * then the debates argued in depth and a new essay plan.
 */
export interface Upgrade {
  exam: Block[]
  /** [what to use it for, quotation or evidence, source] */
  quotes: [string, string, string][]
  deep: UpgradeDebate[]
  essayPlan: Guide['essayPlan']
}
