import { PARAGRAPHS12 } from './paragraphs12'
import { PARAGRAPHS13 } from './paragraphs13'
import { TOPICS } from '../syllabus'
import type { ParagraphTask } from './types'
import { UPGRADES, drillId } from '../guide/deep'

export type { ParagraphTask } from './types'

/** Turn a specification debate into a paragraph task: “Whether X” becomes “Evaluate whether X.” */
function taskFromDebate(debate: string): string {
  const d = debate.replace(/\.$/, '')
  if (/^(Whether|How|Which)\b/.test(d)) return `Evaluate ${d.charAt(0).toLowerCase()}${d.slice(1)}.`
  return `Evaluate this debate: ${d}.`
}

/** One drill for every debate the specification lists, after the hand-written drills. */
/** One drill per debate in every rebuilt topic, with its top-band paragraph as the model. */
const DEEP: ParagraphTask[] = Object.entries(UPGRADES).flatMap(([topic, u]) =>
  u.deep.map((d) => ({ id: drillId(topic, d.id), topic, task: d.asked[0], hint: d.hint, level6: d.model, difference: d.why, deck: d.id })),
)
const HAND_WRITTEN = [...PARAGRAPHS12, ...PARAGRAPHS13, ...DEEP]
/** A topic whose hand-written drills already cover every debate (as Conscience does) gets no generated ones. */
const covered = (topic: string, debates: number) => topic in UPGRADES || HAND_WRITTEN.filter((t) => t.topic === topic).length > debates
const FROM_DEBATES: ParagraphTask[] = TOPICS.filter((t) => !covered(t.id, t.debates.length)).flatMap((t) =>
  t.debates.map((d, i) => ({
    id: `p-${t.id}-d${i + 1}`,
    topic: t.id,
    task: taskFromDebate(d),
    hint: 'Open with your claim, use a scholar as evidence and test them, meet the strongest objection, and end with a judgement that answers the task.',
    fromDebate: true,
  })),
)

export const PARAGRAPH_TASKS: ParagraphTask[] = [...HAND_WRITTEN, ...FROM_DEBATES]

/** Every paragraph drill for a topic: the debate drills (each with a model and a deck) first, then older ones. */
export function paragraphTasksFor(topic: string): ParagraphTask[] {
  const all = PARAGRAPH_TASKS.filter((t) => t.topic === topic)
  return [...all.filter((t) => t.deck), ...all.filter((t) => !t.deck)]
}

export function paragraphTaskFor(topic: string): ParagraphTask | undefined {
  return paragraphTasksFor(topic)[0]
}

/** The first drill on a topic not yet done, or the first if all are done. */
export function nextParagraphTask(topic: string, done: Set<string>): ParagraphTask | undefined {
  const all = paragraphTasksFor(topic)
  return all.find((t) => !done.has(t.id)) ?? all[0]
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
