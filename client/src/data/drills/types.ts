/** A paragraph drill: one evaluative task, with two model paragraphs to compare. */
export interface ParagraphTask {
  id: string
  topic: string
  /** The task, phrased as a teacher would set it. */
  task: string
  /** What a strong paragraph must do here, shown before writing. */
  hint: string
  /** A solid but limited paragraph, roughly Level 4 quality. */
  level4: string
  /** An excellent paragraph, roughly Level 6 quality. */
  level6: string
  /** Why the Level 6 paragraph is better, in two or three points. */
  difference: string[]
}
