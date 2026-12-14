import type { Depth } from './types'
import { PHILOSOPHY_DEPTH } from './philosophy'
import { ETHICS_DEPTH } from './ethics'
import { CHRISTIANITY_DEPTH } from './christianity'

export type { Depth } from './types'

/** The A* layer by topic id. */
export const DEPTH: Record<string, Depth> = { ...PHILOSOPHY_DEPTH, ...ETHICS_DEPTH, ...CHRISTIANITY_DEPTH }

/** Indicative content for the essay marker: lines of argument and scholarly exchanges for a topic. */
export function indicativeFor(topic: string): string[] {
  const d = DEPTH[topic]
  if (!d) return []
  return [
    ...d.lines.map((l) => `${l.thesis} Evidence: ${l.evidence} Must answer: ${l.mustAnswer}`),
    ...d.conversations.map((c) => `${c.who} replying to ${c.replyTo}: ${c.point}`),
  ]
}
