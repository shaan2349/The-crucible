import type { Upgrade } from './types'
import { NATURAL_LAW } from './naturalLaw'
import { SITUATION_ETHICS } from './situationEthics'
import { KANTIAN_ETHICS } from './kantianEthics'
import { UTILITARIANISM } from './utilitarianism'
import { EUTHANASIA } from './euthanasia'
import { BUSINESS_ETHICS } from './businessEthics'
import { META_ETHICS } from './metaEthics'
import { SEXUAL_ETHICS } from './sexualEthics'

export type { Upgrade, UpgradeDebate } from './types'

/** Topics rebuilt debate-first, by topic id. Conscience was the pilot and is written in full in ../conscience.ts. */
export const UPGRADES: Record<string, Upgrade> = {
  'natural-law': NATURAL_LAW,
  'situation-ethics': SITUATION_ETHICS,
  'kantian-ethics': KANTIAN_ETHICS,
  'utilitarianism': UTILITARIANISM,
  'euthanasia': EUTHANASIA,
  'business-ethics': BUSINESS_ETHICS,
  'meta-ethics': META_ETHICS,
  'sexual-ethics': SEXUAL_ETHICS,
}

/** The paragraph drill id for a debate. */
export const drillId = (topic: string, debate: string) => `p-${topic}-${debate}`
