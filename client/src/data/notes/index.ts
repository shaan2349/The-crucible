import type { Notes } from './types'
import { FULL_NOTES } from './full'

export type { Notes } from './types'

/** Revision notes by topic id (see syllabus.ts), for all 30 topics. */
export const NOTES: Record<string, Notes> = { ...FULL_NOTES }
