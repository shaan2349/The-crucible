import type { Notes } from './types'
import { PHILOSOPHY_NOTES } from './philosophy'
import { ETHICS_NOTES } from './ethics'
import { CHRISTIANITY_NOTES } from './christianity'
import { YEAR13_NOTES } from './year13'

export type { Notes } from './types'

/** Revision notes by topic id (see syllabus.ts), for all 30 topics. */
export const NOTES: Record<string, Notes> = { ...PHILOSOPHY_NOTES, ...ETHICS_NOTES, ...CHRISTIANITY_NOTES, ...YEAR13_NOTES }
