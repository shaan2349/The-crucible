import { PARAGRAPHS12 } from './paragraphs12'
import { PARAGRAPHS13 } from './paragraphs13'
import type { ParagraphTask } from './types'

export type { ParagraphTask } from './types'

export const PARAGRAPH_TASKS: ParagraphTask[] = [...PARAGRAPHS12, ...PARAGRAPHS13]

export function paragraphTaskFor(topic: string): ParagraphTask | undefined {
  return PARAGRAPH_TASKS.find((t) => t.topic === topic)
}

/** The six habits a paragraph is coached on: the A* habits that show inside one paragraph. */
export const HABITS = [
  { id: 'focus', name: 'Answers the task', short: 'Focus' },
  { id: 'knowledge', name: 'Accurate knowledge and terms', short: 'Knowledge' },
  { id: 'evaluation', name: 'Evaluates, not just describes', short: 'Evaluation' },
  { id: 'scholars', name: 'Scholars used critically', short: 'Scholars' },
  { id: 'objection', name: 'Meets the strongest objection', short: 'Objection' },
  { id: 'judgement', name: 'Reaches a justified judgement', short: 'Judgement' },
] as const

export type HabitId = (typeof HABITS)[number]['id']
