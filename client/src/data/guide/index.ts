import type { Guide } from './types'
import { ANCIENT_INFLUENCES } from './ancientInfluences'

export type { Guide, Block, GuideSection } from './types'

/** Revision-guide notes by topic id; topics move here as they are rewritten. */
export const GUIDES: Record<string, Guide> = {
  'ancient-influences': ANCIENT_INFLUENCES,
}
