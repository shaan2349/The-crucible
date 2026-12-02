import type { Notes } from '../types'
import { PHILOSOPHY12A } from './philosophy12a'
import { PHILOSOPHY12B } from './philosophy12b'
import { PHILOSOPHY12C } from './philosophy12c'

/** Full-depth notes, which replace the shorter notes topic by topic. */
export const FULL_NOTES: Record<string, Notes> = { ...PHILOSOPHY12A, ...PHILOSOPHY12B, ...PHILOSOPHY12C }
