import type { Guide } from './types'
import { UPGRADES, drillId } from './deep'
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
import { AUGUSTINE_HUMAN_NATURE } from './augustineHumanNature'
import { DEATH_AFTERLIFE } from './deathAfterlife'
import { KNOWLEDGE_OF_GOD } from './knowledgeOfGod'
import { PERSON_OF_JESUS } from './personOfJesus'
import { CHRISTIAN_MORAL_PRINCIPLES } from './christianMoralPrinciples'
import { CHRISTIAN_MORAL_ACTION } from './christianMoralAction'
import { PLURALISM_THEOLOGY } from './pluralismTheology'
import { PLURALISM_SOCIETY } from './pluralismSociety'
import { GENDER_SOCIETY } from './genderSociety'
import { GENDER_THEOLOGY } from './genderTheology'
import { SECULARISM } from './secularism'
import { LIBERATION_THEOLOGY } from './liberationTheology'

export type { Guide, Block, GuideSection, DeepDebate } from './types'

/** Revision-guide notes by topic id, before the debate-first rebuild is layered on. */
const BASE: Record<string, Guide> = {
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
  'augustine-human-nature': AUGUSTINE_HUMAN_NATURE,
  'death-afterlife': DEATH_AFTERLIFE,
  'knowledge-of-god': KNOWLEDGE_OF_GOD,
  'person-of-jesus': PERSON_OF_JESUS,
  'christian-moral-principles': CHRISTIAN_MORAL_PRINCIPLES,
  'christian-moral-action': CHRISTIAN_MORAL_ACTION,
  'pluralism-theology': PLURALISM_THEOLOGY,
  'pluralism-society': PLURALISM_SOCIETY,
  'gender-society': GENDER_SOCIETY,
  'gender-theology': GENDER_THEOLOGY,
  'secularism': SECULARISM,
  'liberation-theology': LIBERATION_THEOLOGY,
}

/** Revision-guide notes by topic id. */
export const GUIDES: Record<string, Guide> = Object.fromEntries(
  Object.entries(BASE).map(([id, g]) => {
    const u = UPGRADES[id]
    if (!u) return [id, g]
    const guide: Guide = {
      ...g,
      sections: [
        { heading: 'How this topic is examined', blocks: u.exam },
        ...g.sections,
        {
          heading: 'Quotations and evidence worth learning',
          blocks: [
            { table: { head: ['Use it for', 'Quotation or evidence', 'Source'], rows: u.quotes.map((q) => [...q]) } },
            { tip: 'One precise quotation, used to make a point, is worth more than three dropped in. Learn the ones you find most useful, not all of them.' },
          ],
        },
      ],
      debates: [],
      deep: u.deep.map((d) => ({ id: d.id, question: d.question, asked: d.asked, line: d.line, moves: d.moves, judgement: d.judgement, traps: d.traps, drill: drillId(id, d.id) })),
      essayPlan: u.essayPlan,
    }
    return [id, guide]
  }),
)
