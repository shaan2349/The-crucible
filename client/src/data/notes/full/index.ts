import type { Notes } from '../types'
import { PHILOSOPHY12A } from './philosophy12a'
import { PHILOSOPHY12B } from './philosophy12b'
import { PHILOSOPHY12C } from './philosophy12c'
import { ETHICS12A } from './ethics12a'
import { ETHICS12B } from './ethics12b'
import { CHRISTIANITY12A } from './christianity12a'
import { CHRISTIANITY12B } from './christianity12b'

/** Full-depth notes, which replace the shorter notes topic by topic. */
export const FULL_NOTES: Record<string, Notes> = {
  ...PHILOSOPHY12A,
  ...PHILOSOPHY12B,
  ...PHILOSOPHY12C,
  ...ETHICS12A,
  ...ETHICS12B,
  ...CHRISTIANITY12A,
  ...CHRISTIANITY12B,
}
