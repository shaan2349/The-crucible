import { Router } from 'express'
import { structured } from '../claude.js'
import { SAFETY_RULE } from '../authenticity.js'
import { replyChannel } from '../reply.js'

/**
 * Exam practice for OCR A Level Religious Studies (H573): marks a 40-mark
 * essay, or the plan for one, the way an OCR examiner would, with separate
 * levels for AO1 (knowledge and understanding, out of 16) and AO2 (analysis
 * and evaluation, out of 24), and feedback the student can act on.
 */
export const examRouter = Router()

/** OCR's level bands for a 40-mark question. */
const AO1_BANDS: [number, number][] = [[0, 0], [1, 2], [3, 4], [5, 7], [8, 10], [11, 13], [14, 16]]
const AO2_BANDS: [number, number][] = [[0, 0], [1, 4], [5, 8], [9, 12], [13, 16], [17, 20], [21, 24]]

interface Marking {
  ao1: { level: number; mark: number; comment: string }
  ao2: { level: number; mark: number; comment: string }
  verdict: string
  strengths: string[]
  improvements: string[]
  missing: string[]
  nextStep: string
}

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const list = (v: unknown, max: number) => (Array.isArray(v) ? v.filter((x) => typeof x === 'string').map((x) => (x as string).slice(0, 300)).slice(0, max) : [])

/** Keeps a level and mark consistent with OCR's bands. */
function fit(raw: { level?: number; mark?: number }, bands: [number, number][]) {
  const level = Math.max(0, Math.min(6, Math.round(Number(raw?.level) || 0)))
  const [lo, hi] = bands[level]
  const mark = Math.max(lo, Math.min(hi, Math.round(Number(raw?.mark) || lo)))
  return { level, mark }
}

const MARKER = `You are an experienced, fair OCR A Level Religious Studies examiner (H573), marking a student's response to a 40-mark question. The student is preparing for the exam and wants honest marks and feedback they can act on.

Every question is assessed on two Assessment Objectives, each given its own level (they can differ):
AO1, knowledge and understanding, out of 16: selection, accuracy and detail of relevant material, use of technical terms, and use of scholars, academic approaches and sources of wisdom and authority.
AO2, analysis and evaluation, out of 24: how well the response answers the question, the quality of the argument and reasoning, justified conclusions, critical engagement with different views, and a coherent line of reasoning throughout.

Levels (AO1 marks / AO2 marks):
6 Excellent (14-16 / 21-24): fully focused on the question; accurate, detailed and nuanced knowledge; precise technical vocabulary; an extensive range of scholars; a confident, insightful, sustained argument with justified judgements throughout.
5 Very good (11-13 / 17-20): focused on the precise question; accurate and detailed; a very good range of scholars; a clear, mostly successful argument, well developed and justified.
4 Good (8-10 / 13-16): addresses the question well; mostly accurate with reasonable depth or breadth; a good range of scholars; a generally successful argument with some development and justification.
3 Satisfactory (5-7 / 9-12): generally addresses the question; some accurate knowledge but lacking depth or breadth; partial success with scholars; some successful argument, but views often asserted rather than justified.
2 Basic (3-4 / 5-8): may address the general topic rather than the question; limited, partly relevant knowledge; argument attempted but little justified.
1 Weak (1-2 / 1-4): almost ignores the question; very little relevant material; very little argument.
0: nothing creditworthy.

Mark by best fit: start at the top level and work down to the one that matches. Within a level, place the mark lower if it is borderline and higher if it consistently meets the level. A response that does not engage with both sides of the debate, or never reaches a judgement, cannot reach the top AO2 levels.

Be calibrated, never generous. Length alone earns nothing, but a short response cannot show the depth or range the higher levels require: a paragraph rarely goes above Level 2 or 3. Description without argument limits AO2 however accurate it is. Judge only what is written; do not credit what the student might know.

Feedback rules:
- Address the student as "you", in plain, encouraging but honest English suitable for a sixteen- to eighteen-year-old.
- Be specific to THIS answer: name the thinkers, arguments and moments in it. Never give generic advice like "add more detail" without saying exactly what detail.
- Strengths: two or three things that genuinely earned marks.
- Improvements: two to four concrete changes that would raise the mark, each saying what to add or change and where.
- Missing: up to four pieces of relevant course knowledge (thinkers, arguments, terms) the answer could have used, chosen for this question.
- nextStep: the single most valuable thing to do differently next time.
- verdict: one short sentence summing up the response.
- Never invent quotations or attribute views to thinkers that they did not hold.
${SAFETY_RULE}`

examRouter.post('/mark', async (req, res) => {
  const b = req.body ?? {}
  const question = str(b.question, 500)
  const answer = str(b.answer, 14000)
  const mode = b.mode === 'plan' ? 'plan' : 'essay'
  const topicTitle = str(b.topic?.title, 200)
  const topicSummary = str(b.topic?.summary, 600)
  const debates = list(b.topic?.debates, 6)
  const thinkers = list(b.topic?.thinkers, 12)
  const paper = str(b.topic?.paper, 80)
  const year = b.topic?.year === 13 ? 13 : 12
  if (!question) return void res.status(400).json({ error: 'question is required' })
  if (answer.length < (mode === 'plan' ? 40 : 120))
    return void res.status(400).json({ error: mode === 'plan' ? 'Write a little more of your plan first.' : 'Write a little more before asking for a mark: at least a full paragraph.' })

  const reply = replyChannel<Marking>(req, res)
  try {
    const result = await structured<Marking>({
      onPartial: reply.onPartial,
      system:
        MARKER +
        (mode === 'plan'
          ? `\n\nThis is a PLAN, not a full essay. Mark the level the essay would most likely reach if written out as planned, assuming it is developed sensibly but adding nothing that is not in the plan. Focus feedback on the argument's structure, the line of reasoning, whether each side is covered, and whether the plan reaches a justified judgement.`
          : ''),
      prompt: `Paper: ${paper || 'OCR H573'} (Year ${year} content)
Topic: ${topicTitle}
${topicSummary ? `What the topic covers: ${topicSummary}\n` : ''}${thinkers.length ? `Course thinkers for this topic: ${thinkers.join(', ')}\n` : ''}${debates.length ? `Debates the specification lists for this topic:\n${debates.map((d) => `- ${d}`).join('\n')}\n` : ''}
Question (40 marks): ${question}

The student's ${mode === 'plan' ? 'plan' : 'answer'} (${answer.split(/\s+/).length} words):
"""
${answer}
"""`,
      toolName: 'record_marking',
      toolDescription: 'Records the AO1 and AO2 levels and marks with feedback for the student.',
      schema: {
        type: 'object',
        properties: {
          verdict: { type: 'string', description: 'One short sentence summing up the response.' },
          ao1: {
            type: 'object',
            properties: {
              level: { type: 'integer', minimum: 0, maximum: 6 },
              mark: { type: 'integer', minimum: 0, maximum: 16 },
              comment: { type: 'string', description: 'Two sentences on the knowledge and understanding shown.' },
            },
            required: ['level', 'mark', 'comment'],
          },
          ao2: {
            type: 'object',
            properties: {
              level: { type: 'integer', minimum: 0, maximum: 6 },
              mark: { type: 'integer', minimum: 0, maximum: 24 },
              comment: { type: 'string', description: 'Two sentences on the analysis, evaluation and argument.' },
            },
            required: ['level', 'mark', 'comment'],
          },
          strengths: { type: 'array', items: { type: 'string' }, minItems: 1, maxItems: 3 },
          improvements: { type: 'array', items: { type: 'string' }, minItems: 2, maxItems: 4 },
          missing: { type: 'array', items: { type: 'string' }, maxItems: 4 },
          nextStep: { type: 'string' },
        },
        // only the marks are essential; feedback lists may be short or absent
        required: ['ao1', 'ao2'],
      },
      maxTokens: 1800,
    })
    const ao1 = fit(result.ao1, AO1_BANDS)
    const ao2 = fit(result.ao2, AO2_BANDS)
    reply.done({
      mode,
      verdict: str(result.verdict, 300),
      ao1: { ...ao1, comment: str(result.ao1?.comment, 600) },
      ao2: { ...ao2, comment: str(result.ao2?.comment, 600) },
      total: ao1.mark + ao2.mark,
      strengths: list(result.strengths, 3),
      improvements: list(result.improvements, 4),
      missing: list(result.missing, 4),
      nextStep: str(result.nextStep, 300),
    })
  } catch (err) {
    console.error('exam/mark failed', err)
    reply.fail(502, 'Claude request failed')
  }
})
