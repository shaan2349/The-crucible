import type { Notes } from './types'
import { PHILOSOPHY_NOTES } from './philosophy'
import { ETHICS_NOTES } from './ethics'
import { CHRISTIANITY_NOTES } from './christianity'

export type { Notes } from './types'

/** Revision notes by topic id (see syllabus.ts). Year 12 topics so far. */
export const NOTES: Record<string, Notes> = { ...PHILOSOPHY_NOTES, ...ETHICS_NOTES, ...CHRISTIANITY_NOTES }
