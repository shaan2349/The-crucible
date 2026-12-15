/** A paragraph drill: one evaluative task, with two model paragraphs to compare. */
export interface ParagraphTask {
  id: string
  topic: string
  /** The task, phrased as a teacher would set it. */
  task: string
  /** What a strong paragraph must do here, shown before writing. */
  hint: string
  /** A typical paragraph, roughly Level 3 to 4. Hand-written tasks only. */
  level4?: string
  /** A top-band paragraph, Level 6. Hand-written tasks only. */
  level6?: string
  /** Why the top-band paragraph is better. Hand-written tasks only. */
  difference?: string[]
  /** True for drills made from the specification's debates, which have no model paragraphs. */
  fromDebate?: boolean
  /** the flashcard deck for this debate (a subtopic id), offered after the paragraph is marked */
  deck?: string
}
