/**
 * Revision-guide notes: the format every topic is being rewritten into.
 * Written to read like a top revision guide: a summary first, then the
 * specification's content in order, with quotations, scholars, comparison
 * tables and evaluation set out clearly, then the debates and an essay plan.
 */
export type Block =
  | { p: string }
  | { list: string[] }
  | { quote: string; source: string }
  | { scholar: string; view: string }
  | { table: { head: string[]; rows: string[][] } }
  | { strengths: string[]; weaknesses: string[] }
  | { tip: string }

export interface GuideSection {
  heading: string
  blocks: Block[]
}

export interface Guide {
  /** four to six bullet points: the topic in a nutshell */
  nutshell: string[]
  /** what the specification says you must know */
  checklist: string[]
  sections: GuideSection[]
  /** each specification debate, argued both ways, with a judgement */
  debates: { question: string; for: string[]; against: string[]; judgement: string }[]
  /** a model plan for a likely 40-mark question */
  essayPlan: { question: string; thesis: string; paragraphs: string[]; conclusion: string }
  terms: [string, string][]
}
