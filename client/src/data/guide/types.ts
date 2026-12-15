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

/**
 * One specification debate argued in depth: the format being piloted on
 * Conscience. Each move is a point, the best reply to it, and the counter-reply,
 * because that chain is what earns the top AO2 levels.
 */
export interface DeepDebate {
  /** also the id of this debate's flashcard deck */
  id: string
  question: string
  /** how exam questions phrase it */
  asked: string[]
  /** the strongest line to argue */
  line: string
  moves: { point: string; reply: string; counter: string }[]
  judgement: string
  /** mistakes that cost marks */
  traps: string[]
  /** the paragraph drill for this debate, whose top-band paragraph is shown as the model */
  drill?: string
}

export interface Guide {
  /** four to six bullet points: the topic in a nutshell */
  nutshell: string[]
  /** what the specification says you must know */
  checklist: string[]
  sections: GuideSection[]
  /** each specification debate, argued both ways, with a judgement */
  debates: { question: string; for: string[]; against: string[]; judgement: string }[]
  /** debates argued in depth; when present they replace `debates` */
  deep?: DeepDebate[]
  /** a model plan for a likely 40-mark question */
  essayPlan: { question: string; thesis: string; paragraphs: string[]; conclusion: string }
  terms: [string, string][]
}
