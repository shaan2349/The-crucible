import type { Guide } from './types'
import { ANCIENT_INFLUENCES } from './ancientInfluences'
import { SOUL_MIND_BODY } from './soulMindBody'
import { ARGUMENTS_OBSERVATION } from './argumentsObservation'
import { ARGUMENTS_REASON } from './argumentsReason'
import { RELIGIOUS_EXPERIENCE } from './religiousExperience'
import { PROBLEM_OF_EVIL } from './problemOfEvil'
import { NATURE_OF_GOD } from './natureOfGod'
import { RELIGIOUS_LANGUAGE_1 } from './religiousLanguage1'
import { RELIGIOUS_LANGUAGE_2 } from './religiousLanguage2'
import { NATURAL_LAW } from './naturalLaw'
import { SITUATION_ETHICS } from './situationEthics'
import { KANTIAN_ETHICS } from './kantianEthics'
import { UTILITARIANISM } from './utilitarianism'
import { EUTHANASIA } from './euthanasia'
import { BUSINESS_ETHICS } from './businessEthics'
import { META_ETHICS } from './metaEthics'
import { CONSCIENCE } from './conscience'
import { SEXUAL_ETHICS } from './sexualEthics'

export type { Guide, Block, GuideSection } from './types'

/** Revision-guide notes by topic id. */
export const GUIDES: Record<string, Guide> = {
  'ancient-influences': ANCIENT_INFLUENCES,
  'soul-mind-body': SOUL_MIND_BODY,
  'arguments-observation': ARGUMENTS_OBSERVATION,
  'arguments-reason': ARGUMENTS_REASON,
  'religious-experience': RELIGIOUS_EXPERIENCE,
  'problem-of-evil': PROBLEM_OF_EVIL,
  'nature-of-god': NATURE_OF_GOD,
  'religious-language-1': RELIGIOUS_LANGUAGE_1,
  'religious-language-2': RELIGIOUS_LANGUAGE_2,
  'natural-law': NATURAL_LAW,
  'situation-ethics': SITUATION_ETHICS,
  'kantian-ethics': KANTIAN_ETHICS,
  'utilitarianism': UTILITARIANISM,
  'euthanasia': EUTHANASIA,
  'business-ethics': BUSINESS_ETHICS,
  'meta-ethics': META_ETHICS,
  'conscience': CONSCIENCE,
  'sexual-ethics': SEXUAL_ETHICS,
}
