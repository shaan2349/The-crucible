import { Router } from 'express'
import { structured } from '../claude.js'
import { SAFETY_RULE } from '../authenticity.js'
import { replyChannel } from '../reply.js'
import { noteFailure } from '../usage.js'
import { parsePartialJson } from '../partialJson.js'

/**
 * The essay coach: short drills for OCR A Level Religious Studies (H573),
 * each giving fast, specific feedback on one skill. The coach never writes
 * the student's answer for them; it names what worked, what didn't, and one
 * change to make, so the student does the rewriting.
 */
export const coachRouter = Router()

// models occasionally leave JSON escapes in text (\\"); show plain quotation marks instead
const str = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/\\+"/g, '"').trim().slice(0, max) : '')
const list = (v: unknown, max: number, len = 400) => (Array.isArray(v) ? v.filter((x) => typeof x === 'string').map((x) => (x as string).slice(0, len)).slice(0, max) : [])

const COACH = `You are an expert OCR A Level Religious Studies (H573) teacher coaching a student who is aiming for an A*. You give short, specific, honest feedback on one skill at a time.

Rules:
- Address the student as "you", in plain English suitable for a sixteen- to eighteen-year-old. Be warm but never inflate praise: an A* student needs to know exactly what is not yet good enough.
- Be specific to what they wrote. Quote their own words (a few words, exactly as written) when you point to something.
- Never write their answer, thesis or paragraph for them, and never give a full model sentence that answers the task. You may suggest a short sentence opening of a few words at most. The student must do the improving.
- Never invent quotations or attribute views to thinkers that they did not hold. If unsure of a detail, do not mention it.
- OCR rewards two things: AO1, accurate and detailed knowledge with precise terms and scholars; and AO2, analysis and evaluation, worth more, which means a clear line of argument, critical use of scholars, weighing the strongest objections, and justified judgements.
${SAFETY_RULE}`

function topicLines(b: Record<string, unknown>) {
  const t = (b.topic ?? {}) as Record<string, unknown>
  const title = str(t.title, 200)
  const thinkers = list(t.thinkers, 12, 80)
  const debates = list(t.debates, 6, 300)
  return `${title ? `Topic: ${title}\n` : ''}${thinkers.length ? `Course thinkers: ${thinkers.join(', ')}\n` : ''}${debates.length ? `Specification debates:\n${debates.map((d) => `- ${d}`).join('\n')}\n` : ''}`
}

/** Parse JSON sent as a string, tolerating raw newlines and a cut-off end. */
function parseLoose(text: string): unknown {
  try {
    return JSON.parse(text)
  } catch {
    try {
      return JSON.parse(text.replace(/[\u0000-\u001f]+/g, ' ').replace(/\\'/g, "'"))
    } catch {
      return parsePartialJson(text) ?? {}
    }
  }
}

const fail = (reply: { fail: (s: number, m: string) => void }, err: unknown, what: string) => {
  console.error(`coach/${what} failed`, err)
  reply.fail(502, 'The coach couldn’t read that just now. Please try again in a moment.')
}

/* ------------------------------ read the question ------------------------------ */

interface QuestionFeedback {
  rating: 'spot on' | 'nearly' | 'missed it'
  keyTerms: string
  demand: string
  trap: string
  tip: string
}

coachRouter.post('/question', async (req, res) => {
  const b = req.body ?? {}
  const question = str(b.question, 500)
  const keyTerms = str(b.keyTerms, 600)
  const demand = str(b.demand, 800)
  if (!question) return void res.status(400).json({ error: 'question is required' })
  if (keyTerms.length + demand.length < 15) return void res.status(400).json({ error: 'Write a little about the key terms and what the question is asking first.' })
  const reply = replyChannel<QuestionFeedback>(req, res)
  try {
    const r = await structured<QuestionFeedback>({
      onPartial: reply.onPartial,
      system: `${COACH}

This drill trains reading a 40-mark question before writing. The student has written (1) the key terms they must define or unpack, and (2) what the question is really asking them to argue. Judge whether they have caught the precise demand of THIS question (its exact wording, any qualifier such as "only", "fully", "best", "more than", and whether it asks them to compare, assess a claim, or judge success), rather than the topic in general.`,
      prompt: `${topicLines(b)}
Question (40 marks): ${question}

The student's key terms: ${keyTerms || '(none given)'}
What the student thinks the question is asking: ${demand || '(none given)'}`,
      toolName: 'record_question_feedback',
      toolDescription: 'Records feedback on how well the student read the question.',
      schema: {
        type: 'object',
        properties: {
          rating: { type: 'string', enum: ['spot on', 'nearly', 'missed it'] },
          keyTerms: { type: 'string', description: 'Two sentences on their key terms: which were right, which they missed.' },
          demand: { type: 'string', description: 'Two sentences on whether they caught what the question asks them to argue.' },
          trap: { type: 'string', description: 'One sentence: the most common way students go wrong with this particular question.' },
          tip: { type: 'string', description: 'One sentence: what to do in the introduction as a result.' },
        },
        required: ['rating', 'demand'],
      },
      maxTokens: 700,
      effort: 'low',
    })
    reply.done({
      rating: ['spot on', 'nearly', 'missed it'].includes(r.rating) ? r.rating : 'nearly',
      keyTerms: str(r.keyTerms, 600),
      demand: str(r.demand, 600),
      trap: str(r.trap, 400),
      tip: str(r.tip, 400),
    })
  } catch (err) {
    fail(reply, err, 'question')
  }
})

/* ----------------------------------- thesis ----------------------------------- */

interface ThesisFeedback {
  checks: { answers: boolean; position: boolean; reason: boolean; precise: boolean }
  comments: { answers: string; position: string; reason: string; precise: string }
  verdict: string
  tip: string
}

coachRouter.post('/thesis', async (req, res) => {
  const b = req.body ?? {}
  const question = str(b.question, 500)
  const thesis = str(b.thesis, 1200)
  if (!question) return void res.status(400).json({ error: 'question is required' })
  if (thesis.length < 25) return void res.status(400).json({ error: 'Write your judgement in a sentence or two first.' })
  const reply = replyChannel<ThesisFeedback>(req, res)
  try {
    const r = await structured<ThesisFeedback>({
      onPartial: reply.onPartial,
      system: `${COACH}

This drill trains the thesis: the two-sentence judgement that opens an A* essay and is defended all the way through. A strong thesis (1) answers the exact question set, (2) takes a clear position, not a fence-sit (a qualified position is fine if the qualification is precise), (3) gives the main reason for that position, and (4) is precise, using the question's key terms and, ideally, naming the decisive issue or thinker. Check each of the four strictly.`,
      prompt: `${topicLines(b)}
Question (40 marks): ${question}

The student's thesis:
"""
${thesis}
"""`,
      toolName: 'record_thesis_feedback',
      toolDescription: 'Records the four checks on the student’s thesis, with comments.',
      schema: {
        type: 'object',
        properties: {
          checks: {
            type: 'object',
            properties: {
              answers: { type: 'boolean', description: 'Answers the exact question set.' },
              position: { type: 'boolean', description: 'Takes a clear position.' },
              reason: { type: 'boolean', description: 'Gives the main reason for the position.' },
              precise: { type: 'boolean', description: 'Precise, using the key terms.' },
            },
            required: ['answers', 'position', 'reason', 'precise'],
          },
          comments: {
            type: 'object',
            properties: {
              answers: { type: 'string' },
              position: { type: 'string' },
              reason: { type: 'string' },
              precise: { type: 'string' },
            },
            description: 'One sentence on each check, quoting their words where useful.',
          },
          verdict: { type: 'string', description: 'One sentence summing up the thesis.' },
          tip: { type: 'string', description: 'One concrete change to make in the rewrite, without writing it for them.' },
        },
        required: ['checks'],
      },
      maxTokens: 800,
      effort: 'low',
    })
    const obj = <T,>(v: unknown): T => (typeof v === 'string' ? parseLoose(v) : (v ?? {})) as T
    const c = obj<ThesisFeedback['checks']>(r.checks)
    const m = obj<ThesisFeedback['comments']>(r.comments)
    reply.done({
      checks: { answers: !!c.answers, position: !!c.position, reason: !!c.reason, precise: !!c.precise },
      comments: { answers: str(m.answers, 400), position: str(m.position, 400), reason: str(m.reason, 400), precise: str(m.precise, 400) },
      verdict: str(r.verdict, 300),
      tip: str(r.tip, 400),
    })
  } catch (err) {
    fail(reply, err, 'thesis')
  }
})

/* ---------------------------------- paragraph ---------------------------------- */

const HABITS = ['focus', 'knowledge', 'evaluation', 'scholars', 'objection', 'judgement'] as const
type Habit = (typeof HABITS)[number]
type Rating = 'shown' | 'partly' | 'missing'

interface ParagraphFeedback {
  habits: Record<Habit, { rating: Rating; comment: string }>
  levelLike: number
  strength: string
  oneChange: string
  progress?: { improved: string[]; still: string[] }
}

coachRouter.post('/paragraph', async (req, res) => {
  const b = req.body ?? {}
  const task = str(b.task, 400)
  const paragraph = str(b.paragraph, 4000)
  const previous = str(b.previous, 4000)
  if (!task) return void res.status(400).json({ error: 'task is required' })
  if (paragraph.split(/\s+/).length < 40) return void res.status(400).json({ error: 'Write a full paragraph first: at least forty words.' })
  const reply = replyChannel<ParagraphFeedback>(req, res)
  const habit = { type: 'object', properties: { rating: { type: 'string', enum: ['shown', 'partly', 'missing'] }, comment: { type: 'string', description: 'One sentence, quoting their words where useful.' } }, required: ['rating'] }
  try {
    const r = await structured<ParagraphFeedback>({
      onPartial: reply.onPartial,
      system: `${COACH}

This drill trains one evaluative paragraph, the building block of a Level 6 essay. Judge the paragraph against six habits, strictly, as an A* examiner would:
- focus: it answers the exact task set, not the topic in general.
- knowledge: accurate, precise knowledge and technical terms.
- evaluation: it weighs and judges, saying how strong a point is and why, rather than describing views and adding "however, some disagree".
- scholars: scholars are used as evidence for a step in the student's own argument and are tested, not summarised one after another.
- objection: it meets the strongest relevant objection and answers it.
- judgement: it ends with a justified mini-judgement that answers the task.
"shown" means clearly done; "partly" means attempted but weak or asserted; "missing" means absent. Most paragraphs by good students show two or three habits; reserve "shown" for real success.

levelLike: on OCR's 1-6 scale for AO2, roughly what level of essay paragraphs like this one would belong to. Judge the paragraph as a paragraph: do not mark it down for lacking the range a whole essay needs. Anchors: a descriptive paragraph with a "however" and a weak conclusion is about Level 3; clear argument with some evaluation is Level 4; a paragraph that argues throughout, uses scholars critically, meets the strongest objection and answers it, and ends with a precise, justified judgement is Level 6, even if a few details could be added; Level 5 is that standard with one habit clearly weaker.
strength: the single best thing in the paragraph.
oneChange: the single change that would lift it most, saying exactly what to do and where, without writing it for them.${previous ? '\n\nThis is a REWRITE. The earlier version is given too. Fill progress: what improved (be specific) and what still needs work. Judge the rewrite on its own merits for the habits and level.' : ''}`,
      prompt: `${topicLines(b)}
Task: ${task}
${previous ? `\nThe student's earlier version:\n"""\n${previous}\n"""\n` : ''}
The student's paragraph${previous ? ' (rewrite)' : ''}:
"""
${paragraph}
"""`,
      toolName: 'record_paragraph_feedback',
      toolDescription: 'Records the six habit ratings and feedback on the student’s paragraph.',
      schema: {
        type: 'object',
        properties: {
          habits: { type: 'object', properties: Object.fromEntries(HABITS.map((h) => [h, habit])), required: [...HABITS] },
          levelLike: { type: 'integer', minimum: 1, maximum: 6 },
          strength: { type: 'string' },
          oneChange: { type: 'string' },
          ...(previous
            ? { progress: { type: 'object', properties: { improved: { type: 'array', items: { type: 'string' }, maxItems: 3 }, still: { type: 'array', items: { type: 'string' }, maxItems: 3 } } } }
            : {}),
        },
        required: ['habits', 'levelLike'],
      },
      maxTokens: 1400,
    })
    // Models sometimes send a nested object as a JSON string, or as a list of
    // { habit, rating } items; accept any of those shapes.
    let raw: unknown = r.habits
    if (typeof raw === 'string') raw = parseLoose(raw)
    if (Array.isArray(raw)) raw = Object.fromEntries(raw.map((x) => [x?.habit ?? x?.id ?? x?.name, x]))
    const got = (raw ?? {}) as Record<string, { rating?: string; comment?: string } | string>
    const habits = {} as ParagraphFeedback['habits']
    for (const h of HABITS) {
      const v = got[h]
      const x = typeof v === 'string' ? { rating: v.toLowerCase(), comment: '' } : v
      const rating = String(x?.rating ?? '').toLowerCase()
      habits[h] = { rating: (['shown', 'partly', 'missing'].includes(rating) ? rating : 'missing') as Rating, comment: str(x?.comment, 400) }
    }
    // every habit missing usually means an unexpected shape; log it to diagnose
    if (HABITS.every((h) => habits[h].rating === 'missing')) noteFailure({ tool: 'record_paragraph_feedback', missing: 'all habits', raw: `${typeof r.habits}: ${r.habits && typeof r.habits === 'object' ? Object.keys(r.habits).join(',') : ''}` })
    reply.done({
      habits,
      levelLike: Math.max(1, Math.min(6, Math.round(Number(r.levelLike) || 3))),
      strength: str(r.strength, 400),
      oneChange: str(r.oneChange, 500),
      ...(previous ? { progress: { improved: list(r.progress?.improved, 3), still: list(r.progress?.still, 3) } } : {}),
    })
  } catch (err) {
    fail(reply, err, 'paragraph')
  }
})

/* ----------------------------- defend your judgement ----------------------------- */

interface Round {
  thinker: string
  objection: string
  reply: string
}

function roundsFrom(v: unknown): Round[] {
  if (!Array.isArray(v)) return []
  return v.slice(0, 3).map((r) => ({ thinker: str(r?.thinker, 80), objection: str(r?.objection, 1200), reply: str(r?.reply, 3000) }))
}

interface Objection {
  thinker: string
  objection: string
}

coachRouter.post('/defend/objection', async (req, res) => {
  const b = req.body ?? {}
  const debate = str(b.debate, 400)
  const judgement = str(b.judgement, 1200)
  const rounds = roundsFrom(b.rounds)
  if (!debate) return void res.status(400).json({ error: 'debate is required' })
  if (judgement.length < 25) return void res.status(400).json({ error: 'State your judgement in a sentence or two first.' })
  const reply = replyChannel<Objection>(req, res)
  try {
    const r = await structured<Objection>({
      onPartial: reply.onPartial,
      system: `${COACH}

This is "Defend your judgement": training for AO2. The student has stated a judgement on a debate from the specification. Your job now is to give the STRONGEST objection to their judgement that has not yet been raised, as a named thinker would put it, so the student must answer it in writing as they would in an evaluation paragraph.

Rules for the objection:
- Choose a thinker from the course list who genuinely held a view opposed to the student's judgement, and make the objection one they would actually make. Never put words or views in a thinker's mouth that they did not hold. If no listed thinker fits, use "An examiner" as the speaker.
- Aim at the weakest point in the student's judgement${rounds.length ? ' or in their previous replies' : ''}. Do not repeat an objection already raised.
- Two to four sentences, in plain modern English (not a pastiche of old-fashioned speech), ending with a direct challenge the student must answer.
- Do not quote the thinker unless you are certain of the exact words.`,
      prompt: `${topicLines(b)}
Debate: ${debate}

The student's judgement: "${judgement}"
${rounds.length ? `\nThe exchange so far:\n${rounds.map((x, i) => `Round ${i + 1}. ${x.thinker} objected: ${x.objection}\nThe student replied: ${x.reply}`).join('\n\n')}\n` : ''}
Give objection number ${rounds.length + 1} of 3.`,
      toolName: 'record_objection',
      toolDescription: 'Records the next objection and who makes it.',
      schema: {
        type: 'object',
        properties: {
          thinker: { type: 'string', description: 'The thinker making the objection, by name, or "An examiner".' },
          objection: { type: 'string' },
        },
        required: ['thinker', 'objection'],
      },
      maxTokens: 500,
      effort: 'low',
    })
    reply.done({ thinker: str(r.thinker, 80) || 'An examiner', objection: str(r.objection, 1200) })
  } catch (err) {
    fail(reply, err, 'defend/objection')
  }
})

interface DefenceReview {
  outcome: 'held' | 'refined' | 'weakened'
  verdict: string
  rounds: { rating: 'strong' | 'adequate' | 'weak'; comment: string }[]
  best: number
  revisedJudgement: string
  advice: string
}

coachRouter.post('/defend/review', async (req, res) => {
  const b = req.body ?? {}
  const debate = str(b.debate, 400)
  const judgement = str(b.judgement, 1200)
  const rounds = roundsFrom(b.rounds).filter((r) => r.reply)
  if (!debate || judgement.length < 25 || !rounds.length) return void res.status(400).json({ error: 'Answer at least one objection first.' })
  const reply = replyChannel<DefenceReview>(req, res)
  try {
    const r = await structured<DefenceReview>({
      onPartial: reply.onPartial,
      system: `${COACH}

Review how well the student defended their judgement across the exchange, as an A* examiner judging AO2. For each reply: "strong" means it engaged the objection directly and either answered it or justifiably refined the judgement; "adequate" means it responded but asserted more than it argued; "weak" means it dodged, repeated itself, or misunderstood the objection.
outcome: "held" if the judgement survived intact, "refined" if the student sensibly qualified it in response to objections (this is a strength, not a failure), "weakened" if objections were left standing.
revisedJudgement: describe in one sentence how their judgement now stands after the exchange, in their terms, without writing their essay for them.
best: the 1-based number of the strongest reply.
advice: one concrete thing to do in an essay on this debate.`,
      prompt: `${topicLines(b)}
Debate: ${debate}
The student's judgement: "${judgement}"

${rounds.map((x, i) => `Round ${i + 1}. ${x.thinker} objected: ${x.objection}\nThe student replied: ${x.reply}`).join('\n\n')}`,
      toolName: 'record_defence_review',
      toolDescription: 'Records the review of the student’s defence.',
      schema: {
        type: 'object',
        properties: {
          outcome: { type: 'string', enum: ['held', 'refined', 'weakened'] },
          verdict: { type: 'string', description: 'Two sentences on the defence overall.' },
          rounds: {
            type: 'array',
            items: { type: 'object', properties: { rating: { type: 'string', enum: ['strong', 'adequate', 'weak'] }, comment: { type: 'string' } }, required: ['rating'] },
          },
          best: { type: 'integer', minimum: 1, maximum: 3 },
          revisedJudgement: { type: 'string' },
          advice: { type: 'string' },
        },
        required: ['outcome', 'rounds'],
      },
      maxTokens: 1200,
    })
    let rs: unknown = r.rounds
    if (typeof rs === 'string') rs = parseLoose(rs)
    const list2 = Array.isArray(rs) ? rs : []
    reply.done({
      outcome: ['held', 'refined', 'weakened'].includes(r.outcome) ? r.outcome : 'refined',
      verdict: str(r.verdict, 600),
      rounds: rounds.map((_, i) => {
        const x = list2[i] as { rating?: string; comment?: string } | undefined
        return { rating: ['strong', 'adequate', 'weak'].includes(String(x?.rating)) ? x!.rating : 'adequate', comment: str(x?.comment, 500) }
      }),
      best: Math.max(1, Math.min(rounds.length, Math.round(Number(r.best) || 1))),
      revisedJudgement: str(r.revisedJudgement, 500),
      advice: str(r.advice, 500),
    })
  } catch (err) {
    fail(reply, err, 'defend/review')
  }
})
