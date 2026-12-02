import type { Depth } from './types'
import { PHILOSOPHY_DEPTH } from './philosophy'
import { ETHICS_DEPTH } from './ethics'
import { CHRISTIANITY_DEPTH } from './christianity'

export type { Depth } from './types'

/** The A* layer by topic id. */
export const DEPTH: Record<string, Depth> = { ...PHILOSOPHY_DEPTH, ...ETHICS_DEPTH, ...CHRISTIANITY_DEPTH }
