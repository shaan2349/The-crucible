/**
 * Revision notes for one topic of the OCR course: what a student needs for
 * the knowledge marks (AO1) and the arguments they need for the evaluation
 * marks (AO2). Written in advance and checked, so they are free and instant.
 */
export interface Notes {
  /** two or three sentences: what the topic is about */
  overview: string
  /** the content, one section per specification point */
  sections: {
    heading: string
    /** full explanation, as paragraphs */
    body?: string[]
    /** short points (older, briefer notes) */
    points?: string[]
    /** key quotations: [quotation, source] */
    quotes?: [string, string][]
    /** evaluation of this section's ideas: strengths, criticisms and replies */
    evaluate?: string[]
  }[]
  /** key terms and what they mean */
  terms: [string, string][]
  /** the strongest points on each side, for evaluation */
  evaluation: { for: string[]; against: string[]; forLabel?: string; againstLabel?: string }
  /** how the exam asks about this, and what top answers do */
  examTips: string[]
}
