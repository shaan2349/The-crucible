import type { Notes } from '../types'
import { PHILOSOPHY12A } from './philosophy12a'
import { PHILOSOPHY12B } from './philosophy12b'
import { PHILOSOPHY12C } from './philosophy12c'
import { ETHICS12A } from './ethics12a'
import { ETHICS12B } from './ethics12b'
import { CHRISTIANITY12A } from './christianity12a'
import { CHRISTIANITY12B } from './christianity12b'
import { PHILOSOPHY13 } from './philosophy13'
import { ETHICS13 } from './ethics13'
import { CHRISTIANITY13 } from './christianity13'

import { DEEPER } from './deeper'
import { SPEC_SECTIONS } from './specExtras'

const BASE: Record<string, Notes> = {
  ...PHILOSOPHY12A,
  ...PHILOSOPHY12B,
  ...PHILOSOPHY12C,
  ...ETHICS12A,
  ...ETHICS12B,
  ...CHRISTIANITY12A,
  ...CHRISTIANITY12B,
  ...PHILOSOPHY13,
  ...ETHICS13,
  ...CHRISTIANITY13,
}

/** Full-depth notes, which replace the shorter notes: the main sections, then any deeper ones. */
export const FULL_NOTES: Record<string, Notes> = Object.fromEntries(
  Object.entries(BASE).map(([id, n]) => [id, { ...n, sections: [...n.sections, ...(DEEPER[id] ?? []), ...(SPEC_SECTIONS[id] ?? [])] }]),
)
