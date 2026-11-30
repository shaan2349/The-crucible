import { Router } from 'express'
import { replyChannel } from '../reply.js'
import { structured } from '../claude.js'
import { PHILOSOPHERS, philosopherById, philosopherVoice } from '../data/philosophers.js'
import { constitutionBlock } from '../data/constitutions.js'
import { styleBlock } from '../preferences.js'
import { AUTHENTICITY_RULES, NO_MANUFACTURED_DISAGREEMENT_RULE } from '../authenticity.js'

export const debateRouter = Router()

const PHILOSOPHER_IDS = PHILOSOPHERS.map((p) => p.id)
// standing = not attacked yet or untouched · defended = attacked and answered
// well (the temple seals it in gold) · weakened = only partly answered (left
// cracked) · conceded = given up with nothing in its place (the column falls)
// · revised = the user rewrote it into a better premise (a new column rises).
const PREMISE_STATUSES = ['standing', 'defended', 'weakened', 'conceded', 'revised'] as const

function badRequest(res: import('express').Response, message: string) {
  res.status(400).json({ error: message })
}

interface PremiseInput {
  id: string
  text: string
  status?: string
}

function validPremises(premises: unknown): premises is PremiseInput[] {
  return (
    Array.isArray(premises) &&
    premises.length > 0 &&
    premises.every((p) => p && typeof p.id === 'string' && typeof p.text === 'string')
  )
}

/* --------------------------- select opponents --------------------------- */

interface SelectOpponentsResult {
  ids: string[]
}

debateRouter.post('/select-opponents', async (req, res) => {
  const claim = typeof req.body?.claim === 'string' ? req.body.claim.trim() : ''
  if (!claim) return badRequest(res, 'claim is required')
  if (claim.length > 2000) return badRequest(res, 'claim is too long')

  const list = PHILOSOPHERS.map((p) => `${p.id}: ${p.name} — ${p.framework}`).join('\n')
  // a debate from the OCR course: prefer that topic's thinkers, so the objections are ones the exam expects
  const course = req.body?.course
  const preferred = Array.isArray(course?.thinkers) ? (course.thinkers as unknown[]).filter((id): id is string => typeof id === 'string' && !!philosopherById(id)).slice(0, 30) : []
  const topicTitle = typeof course?.topic === 'string' ? course.topic.slice(0, 120) : ''
  const courseNote = preferred.length
    ? `\n\nThis position comes from the OCR A Level topic "${topicTitle}". Strongly prefer opponents from these course thinkers, whom students must know (listed most relevant first): ${preferred.join(', ')}. Choose the two from this list who most genuinely disagree with the position; only go outside it if fewer than two of them would.`
    : ''

  try {
    const result = await structured<SelectOpponentsResult>({
      system:
        "You select debate opponents for a philosophy app. Given the user's position, choose exactly 2 " +
        'philosophers from the provided list whose actual, documented frameworks genuinely and substantively ' +
        'conflict with the position — not the two most famous names, and not a pairing that would require ' +
        "inventing disagreement neither philosopher would really have. If a philosopher's real framework " +
        "would mostly agree with the user's position, do not select them just to manufacture a fight.",
      prompt: `Position: "${claim}"${courseNote}\n\nPhilosophers:\n${list}`,
      tier: 'light',
      toolName: 'select_opponents',
      toolDescription: 'Records the two chosen philosopher ids.',
      schema: {
        type: 'object',
        properties: {
          ids: {
            type: 'array',
            items: { type: 'string', enum: PHILOSOPHER_IDS },
            minItems: 2,
            maxItems: 2,
          },
        },
        required: ['ids'],
      },
      maxTokens: 128,
    })

    const ids = result.ids.filter((id) => philosopherById(id)).slice(0, 2)
    if (ids.length !== 2) throw new Error('model did not return two valid ids')
    res.json({ ids })
  } catch (err) {
    console.error('select-opponents failed', err)
    res.status(502).json({ error: 'Claude request failed' })
  }
})

/* --------------------------------- decompose ------------------------------ */

interface DecomposeResult {
  conclusion: string
  premises: { id: string; text: string }[]
}

debateRouter.post('/decompose', async (req, res) => {
  const claim = typeof req.body?.claim === 'string' ? req.body.claim.trim() : ''
  if (!claim) return badRequest(res, 'claim is required')
  if (claim.length > 2000) return badRequest(res, 'claim is too long')

  try {
    const result = await structured<DecomposeResult>({
      system:
        "Break the user's stated position into a formal conclusion and 2-4 supporting premises implied " +
        'by it, made explicit and precise, in their spirit. Extract ONLY the position they actually ' +
        "asserted — if their text describes a situation without clearly staking a claim, reconstruct the " +
        "specific stance they're leaning toward from their own wording, but do not silently hand them the " +
        'strongest or most correct version of it.\n\n' +
        'Write everything in the first person, as the user would say it ("I should keep studying ' +
        'philosophy", never "The user should..."). The conclusion is carved on a temple roof, so keep ' +
        'it short: one plain sentence of at most 12 words. Each premise is one plain sentence of at ' +
        'most 18 words.',
      prompt: `Position: "${claim}"`,
      tier: 'light',
      toolName: 'record_breakdown',
      toolDescription: 'Records the formal conclusion and its supporting premises.',
      schema: {
        type: 'object',
        properties: {
          conclusion: { type: 'string', description: 'First person, at most 12 words.' },
          premises: {
            type: 'array',
            minItems: 2,
            maxItems: 4,
            items: {
              type: 'object',
              properties: {
                id: { type: 'string', description: "e.g. 'p1', 'p2'" },
                text: { type: 'string' },
              },
              required: ['id', 'text'],
            },
          },
        },
        required: ['conclusion', 'premises'],
      },
      maxTokens: 512,
    })
    res.json(result)
  } catch (err) {
    console.error('decompose failed', err)
    res.status(502).json({ error: 'Claude request failed' })
  }
})

/* ---------------------------------- attack --------------------------------- */

interface AttackResult {
  targetPremiseId: string
  text: string
  spokenText: string
}

debateRouter.post('/attack', async (req, res) => {
  const { claim, conclusion, premises, philosopherId, priorRounds, sameRoundAttacks, allowedTargets, language, depth } = req.body ?? {}
  if (typeof claim !== 'string' || !claim.trim()) return badRequest(res, 'claim is required')
  if (typeof conclusion !== 'string' || !conclusion.trim()) return badRequest(res, 'conclusion is required')
  if (!validPremises(premises)) return badRequest(res, 'premises is required')
  const philosopher = typeof philosopherId === 'string' ? philosopherById(philosopherId) : undefined
  if (!philosopher) return badRequest(res, 'philosopherId is invalid')

  type PriorRound = { round: number; userResponse: string | null; attacks?: { philosopherId: string; targetPremiseId: string; text: string }[] }
  const priorText = Array.isArray(priorRounds)
    ? (priorRounds as PriorRound[])
        .map((r) => {
          const said = (Array.isArray(r.attacks) ? r.attacks : [])
            .map((a) => `${philosopherById(a.philosopherId)?.name ?? a.philosopherId} (on ${a.targetPremiseId}): ${String(a.text).slice(0, 900)}`)
            .join('\n')
          return `Round ${r.round}${said ? `\n${said}` : ''}\nUser's response: ${r.userResponse || '(none yet)'}`
        })
        .join('\n\n')
    : ''

  const sameRoundText = Array.isArray(sameRoundAttacks)
    ? sameRoundAttacks
        .map((a: { philosopherId: string; text: string }) => `${philosopherById(a.philosopherId)?.name ?? a.philosopherId}: ${a.text}`)
        .join('\n')
    : ''

  // the client steers objections towards premises nobody has tested yet
  const ids = premises.map((p) => p.id)
  const allowed = Array.isArray(allowedTargets) ? allowedTargets.filter((t): t is string => typeof t === 'string' && ids.includes(t)) : []
  const targets = allowed.length ? allowed : ids

  const voice = philosopherVoice(philosopher.id)
  const voiceBlock = voice
    ? `

Your voice, specifically: ${voice.style}
You would never say things like: ${voice.neverSays.map((s) => `"${s}"`).join(', ')} — these are generic modern clichés no historical thinker in your position would reach for.
Your signature move: ${voice.signature}`
    : ''

  const reply = replyChannel<AttackResult>(req, res)
  try {
    const result = await structured<AttackResult>({
      onPartial: reply.onPartial,
      system: `You are ${philosopher.name} (${philosopher.era}). Framework: ${philosopher.framework}. Your characteristic mode of challenge: ${philosopher.attack}.${voiceBlock}

You are not trying to defeat the user — you are a real thinker in a live conversation, probing whether their reasoning holds. Expose the assumption hiding in their premise, or ask the question that forces them to defend it more precisely, the way you'd actually needle a student or a rival across a table. A strong response often ends by putting the ball back in their court — a pointed question, a demand they clarify a term — rather than delivering a closing argument.

Rules for your response:
- Target length 60-110 words, hard maximum 140. This is one conversational turn, not an essay — do ONE thing (question an assumption, offer an alternative, clarify a distinction, challenge another philosopher, or ask the user something important), not several things at once.
- Somewhere in your response, work in the exact wording or a close paraphrase (2-6 words) of the specific premise you're challenging, so it's clear you engaged with their specific claim — but do NOT make this the first words of your response every time. Vary where it lands: sometimes open with a challenge or a question instead, and fold the quote in mid-response.
- Name at least one specific concept, term, or text genuinely associated with you (e.g. Kant would say "categorical imperative", Rawls would say "veil of ignorance", Nietzsche would say "ressentiment"). A response with no specific terminology is a failure.
- Do NOT write generic philosophical pushback that any philosopher could have said about any topic. Your objection must depend on the actual content of THIS premise.
- Never repeat a point already made in an earlier round, by you or anyone (see Prior rounds). If you return to a premise, take a genuinely new angle or press on what the user's reply left open, and do not reuse your earlier opening.
- Target exactly one premise, and be precise about which exact word or claim in it is the problem. Never target a premise whose status is conceded.${targets.length < ids.length ? ` This turn you must target one of: ${targets.join(', ')} (the others have already been tested).` : ''}
- Never refer to a premise by its id (p1, p2...) or its number alone: the user knows their premises by their words. Quote or paraphrase the words instead. A premise marked revised is the user's new, rewritten version: test it fairly as written.
- Speak in first person, in a register that fits your era and temperament (e.g. Nietzsche is provocative and cutting; Kant is precise and formal; Confucius is measured).
- Match your depth to how the user has actually been engaging (see their prior responses below): if their answers have been short and simple, ask something equally direct and concrete rather than escalating complexity on them; if they've engaged substantively, you may go deeper. If their most recent response was "I don't know" or similar uncertainty, treat that as a real, meaningful answer worth building on — help them locate WHY it's unclear (missing evidence vs. an unclear principle), don't press harder as if they dodged the question.
${sameRoundText ? "- Another thinker has already spoken this round (see below). This is a live discussion between you, not parallel monologues — agree with a caveat, sharpen their point, or directly and specifically contest what THEY said, not just the user's original premise." : ''}
${NO_MANUFACTURED_DISAGREEMENT_RULE}
${constitutionBlock(philosopher.id)}
${AUTHENTICITY_RULES}
${styleBlock(language, depth)}`,
      prompt: `User's original position: "${claim}"\nConclusion: ${conclusion}\nPremises:\n${premises
        .map((pr) => `${pr.id}: ${pr.text} [current status: ${pr.status ?? 'standing'}]`)
        .join('\n')}\n\nPrior rounds:\n${priorText || '(this is round 1)'}${
        sameRoundText ? `\n\nAlready said this round, before you:\n${sameRoundText}` : ''
      }`,
      toolName: 'record_attack',
      toolDescription: 'Records which premise is challenged and the philosopher\'s in-character, in-voice response.',
      schema: {
        type: 'object',
        properties: {
          targetPremiseId: { type: 'string', enum: targets },
          text: {
            type: 'string',
            description: 'The formal written response, as displayed on screen. Full sentences, precise wording.',
          },
        },
        required: ['targetPremiseId', 'text'],
      },
      maxTokens: 450,
    })
    // read aloud as written: a second, spoken version doubled the cost of every objection
    reply.done({ ...result, spokenText: result.text })
  } catch (err) {
    console.error('attack failed', err)
    reply.fail(502, 'Claude request failed')
  }
})

/* --------------------------------- evaluate -------------------------------- */

interface EvaluateResult {
  statuses: { id: string; status: string; reason?: string; revisedText?: string }[]
  revisedConclusion?: string
  note: string
}

debateRouter.post('/evaluate', async (req, res) => {
  const { claim, conclusion, premises, lastRoundAttacks, userResponse, language, depth } = req.body ?? {}
  if (typeof claim !== 'string' || !claim.trim()) return badRequest(res, 'claim is required')
  if (typeof conclusion !== 'string' || !conclusion.trim()) return badRequest(res, 'conclusion is required')
  if (!validPremises(premises)) return badRequest(res, 'premises is required')
  if (typeof userResponse !== 'string' || !userResponse.trim()) return badRequest(res, 'userResponse is required')

  const attacksText = Array.isArray(lastRoundAttacks)
    ? lastRoundAttacks
        .map((a: { philosopherId: string; targetPremiseId: string; text: string }) => {
          const p = philosopherById(a.philosopherId)
          return `${p?.name ?? a.philosopherId} attacked ${a.targetPremiseId}: ${a.text}`
        })
        .join('\n')
    : ''

  try {
    const result = await structured<EvaluateResult>({
      system:
        'You are the strict, fair judge of a philosophical debate. The user defends a position whose premises are ' +
        'drawn as columns of a temple; your judgement decides what happens to each column, so it must be earned.\n\n' +
        'Judge ONLY the specific substance of what the user actually wrote, against the specific objections made. ' +
        'Length, confidence and politeness earn nothing. An answer that changes the subject, restates the premise, ' +
        'or answers a different objection than the one made does not defend it.\n\n' +
        'For every premise give a status:\n' +
        '- standing: not attacked this round and not addressed (keep its previous status if it was weakened or defended).\n' +
        '- defended: attacked, and the user gave a real answer to that exact objection.\n' +
        '- weakened: attacked, and the answer was partial, vague or missed the core of the objection.\n' +
        '- conceded: the user gave it up or had no answer, and did not replace it.\n' +
        '- revised: the user explicitly reformulated the premise into a different, more defensible claim. Put the new ' +
        'premise, in one plain sentence in their spirit, in revisedText. Changing your mind for a good reason is good ' +
        'philosophy, never a loss.\n\n' +
        'A premise already conceded or revised stays that way unless the user explicitly reopens it.\n' +
        'For each premise that was attacked or that the user addressed this round, give reason: one sentence, ' +
        'addressed to the user as "you", saying exactly why it held, cracked, fell or changed, naming the objection. ' +
        'Example: "You answered whether harm can be foreseen, but not Kant\'s point that deception wrongs regardless." ' +
        'Leave reason empty for premises nobody touched.\n' +
        'Keep every reason under 25 words: it is read on a phone.\n' +
        'revisedConclusion: only if the user has rewritten their overall position, or a revision changes what they now conclude, ' +
        'give the new conclusion in first person, at most 12 words (it is carved on the temple roof). Otherwise leave it empty.\n' +
        'note: one short sentence to the user summing up this round, at most 18 words, honest and specific, never flattering.' +
        styleBlock(language, depth),
      prompt: `Claim: "${claim}"\nConclusion: ${conclusion}\nPremises before this response:\n${premises
        .map((pr) => `${pr.id}: ${pr.text} [${pr.status ?? 'standing'}]`)
        .join('\n')}\n\nLatest objections:\n${attacksText}\n\nUser's response: "${userResponse}"`,
      toolName: 'record_statuses',
      cache: true,
      toolDescription: 'Records the judged status of every premise after the user\'s response.',
      schema: {
        type: 'object',
        properties: {
          statuses: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                id: { type: 'string', enum: premises.map((p) => p.id) },
                status: { type: 'string', enum: [...PREMISE_STATUSES] },
                reason: { type: 'string', description: 'One sentence to the user, under 25 words; empty if the premise was not touched.' },
                revisedText: { type: 'string', description: 'Only for status revised: the new premise in one sentence.' },
              },
              required: ['id', 'status'],
            },
          },
          revisedConclusion: { type: 'string', description: 'Only if the user changed their overall position: the new conclusion, first person, at most 12 words.' },
          note: { type: 'string', description: 'One short, honest sentence summing up this round for the user, at most 18 words.' },
        },
        required: ['statuses', 'note'],
      },
      maxTokens: 600,
    })
    // Never let a malformed judgement erase a premise: anything the model
    // left out keeps its previous status.
    const byId = new Map(result.statuses.map((st) => [st.id, st]))
    result.statuses = premises.map((pr) => {
      const st = byId.get(pr.id)
      if (!st || !(PREMISE_STATUSES as readonly string[]).includes(st.status)) {
        return { id: pr.id, status: pr.status ?? 'standing' }
      }
      if (st.status === 'revised' && !st.revisedText?.trim()) return { ...st, status: 'weakened' }
      return st
    })
    res.json(result)
  } catch (err) {
    console.error('evaluate failed', err)
    res.status(502).json({ error: 'Claude request failed' })
  }
})

/* --------------------------------- verdict --------------------------------- */

interface VerdictResult {
  weakestPremiseId: string
  weakestReason: string
  leanedFramework: string
  sharpenedClaim: string
  outcome: string
}

const PARTICIPATION_LEVELS = ['none', 'low', 'full'] as const
type ParticipationLevel = (typeof PARTICIPATION_LEVELS)[number]

const OUTCOME_CATEGORIES = ['REINFORCED', 'REVISED', 'SHIFTED', 'SYNTHESISED', 'UNRESOLVED'] as const

// Honesty is the point of this whole endpoint — the model must never
// describe the user as having leaned on, defended, or been persuaded by
// something they never actually said. What it CAN always speak to is the
// starting claim itself, since that's real regardless of what happened
// (or didn't) afterward.
const PARTICIPATION_INSTRUCTIONS: Record<ParticipationLevel, string> = {
  none: `The user submitted their claim and ended the session WITHOUT responding to a single round — there is no participation to describe. Analyze the STARTING CLAIM AND PREMISES ONLY. Never say the user "leaned on", "relied on", "was persuaded by", "defended", or "argued for" anything — none of that happened. Phrase leanedFramework as what the user's starting claim most resembles (e.g. "Your starting claim was closest to Mill's harm principle"), and weakestReason as a property of the original premises alone (e.g. "the most vulnerable assumption in your starting position"), not something they argued for.`,
  low: `The user responded meaningfully only once or twice, without clearly committing to a changed position. Use cautious, hedged language — "your responses remained closer to…", "you did not clearly adopt either position", "your original view remained largely intact". Do not overstate intellectual change from one or two exchanges.`,
  full: `The user engaged substantially across multiple rounds. Stronger, more direct language is appropriate here IF the transcript actually supports it — e.g. "you leaned increasingly on…", "you rejected [X]'s strongest objection", "your final position moved away from your starting claim". Ground every claim in what the transcript actually shows; do not invent agreement or rejection the user didn't express.`,
}

debateRouter.post('/verdict', async (req, res) => {
  const { claim, conclusion, premises, rounds, participationLevel, language, depth } = req.body ?? {}
  if (typeof claim !== 'string' || !claim.trim()) return badRequest(res, 'claim is required')
  if (typeof conclusion !== 'string' || !conclusion.trim()) return badRequest(res, 'conclusion is required')
  if (!validPremises(premises)) return badRequest(res, 'premises is required')
  if (!Array.isArray(rounds)) return badRequest(res, 'rounds is required')
  if (!PARTICIPATION_LEVELS.includes(participationLevel)) return badRequest(res, 'participationLevel is required')

  const transcript = rounds
    .map(
      (r: { round: number; attacks: { philosopherId: string; text: string }[]; userResponse: string | null }) =>
        `Round ${r.round}:\n${r.attacks
          .map((a) => `${philosopherById(a.philosopherId)?.name ?? a.philosopherId}: ${a.text}`)
          .join('\n')}\nUser: ${r.userResponse?.trim() ? r.userResponse : '(no response given)'}`,
    )
    .join('\n\n')

  try {
    const result = await structured<VerdictResult>({
      system: `Write a short, honest verdict for this philosophical debate. Honesty about what actually happened in the conversation matters more than sounding dramatic or conclusive.${styleBlock(language, depth)}`,
      prompt: `Claim: "${claim}"\nConclusion: ${conclusion}\nFinal premise states:\n${premises
        .map((pr) => `${pr.id}: ${pr.text} [${pr.status ?? 'standing'}]`)
        .join('\n')}\n\nParticipation level: ${participationLevel}\n${PARTICIPATION_INSTRUCTIONS[participationLevel as ParticipationLevel]}\n\nFull transcript:\n${transcript}`,
      toolName: 'record_verdict',
      toolDescription: 'Records the debate verdict.',
      schema: {
        type: 'object',
        properties: {
          weakestPremiseId: { type: 'string', enum: premises.map((p) => p.id) },
          weakestReason: {
            type: 'string',
            description:
              'Which premise proved weakest and why — phrased per the participation-level instructions above. Never imply the user actively defended or argued for a premise they never responded to.',
          },
          leanedFramework: {
            type: 'string',
            description:
              'Which philosopher/school the user\'s position most resembles — phrased per the participation-level instructions above. Only describe this as something the user "leaned on" or was "persuaded by" if the transcript shows real engagement; otherwise describe it as what the starting claim resembles.',
          },
          sharpenedClaim: {
            type: 'string',
            description:
              'A sharpened, more defensible version of their claim. With little or no participation, base this on strengthening the original premises alone, not on a conversation that barely happened.',
          },
          outcome: {
            type: 'string',
            enum: [...OUTCOME_CATEGORIES],
            description: `The overall trajectory of this session, using the full transcript: REINFORCED = user engaged and largely retained their starting position. REVISED = user modified or qualified the original position. SHIFTED = user moved substantially toward another framework. SYNTHESISED = user combined elements from multiple thinkers into a stronger position. UNRESOLVED = user participated but the central issue remained open. Choose based on actual transcript evidence, not assumption.`,
          },
        },
        required: ['weakestPremiseId', 'weakestReason', 'leanedFramework', 'sharpenedClaim', 'outcome'],
      },
      maxTokens: 550,
    })
    // Zero participation can never earn a real trajectory category — this
    // is enforced here rather than trusted to the model, since it's the
    // single most important honesty guarantee this endpoint makes.
    if (participationLevel === 'none') result.outcome = 'UNTESTED'
    res.json(result)
  } catch (err) {
    console.error('verdict failed', err)
    res.status(502).json({ error: 'Claude request failed' })
  }
})
