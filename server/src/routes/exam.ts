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

interface FlatMarking {
  verdict: string
  ao1_level: number
  ao1_mark: number
  ao1_comment: string
  ao2_level: number
  ao2_mark: number
  ao2_comment: string
  strengths: string[]
  improvements: string[]
  missing: string[]
  nextStep: string
}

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

const MARKER = `You are an experienced, fair OCR A Level Religious Studies examiner (H573), marking a student's response to a 40-mark question with OCR's levels of response. The student is preparing for the exam and wants honest marks and feedback they can act on.

Two Assessment Objectives are assessed, each given its own level (they can differ, for example Level 3 for AO1 and Level 2 for AO2):
AO1 (16 marks): knowledge and understanding of religion and belief, credited for the selection, detail and accuracy of what is deployed.
AO2 (24 marks): analysis and evaluation, credited for how well the response addresses the question, using knowledge to draw, express and support conclusions; the quality of the conclusions and points argued, and the clarity and success of the argument.

OCR's AO1 levels:
6 (14-16) An excellent demonstration: fully comprehends the demands of, and focuses on, the question throughout; excellent selection of relevant material which is skilfully used; accurate and highly detailed knowledge showing deep understanding through a complex and nuanced approach; thorough, accurate and precise use of technical terms; an extensive range of scholarly views, academic approaches and/or sources of wisdom and authority.
5 (11-13) Very good: focuses on the precise question throughout; very good selection of relevant material used appropriately; accurate and detailed knowledge showing very good understanding through breadth or depth; accurate technical terms; a very good range of scholarly views.
4 (8-10) Good: addresses the question well; good selection, used appropriately on the whole; mostly accurate knowledge with reasonable depth or breadth; mostly accurate technical terms; a good range of scholarly views.
3 (5-7) Satisfactory: generally addresses the question; mostly sound selection of mostly relevant material; some accurate knowledge, perhaps lacking depth or breadth; generally appropriate terms; a satisfactory range of scholarly views used with only partial success.
2 (3-4) Basic: may address the general topic rather than the question; limited, partially relevant material; accurate but limited knowledge; limited scholarly views used with little success.
1 (1-2) Weak: almost completely ignores the question; very little relevant material or understanding.
0: no creditworthy response.

OCR's AO2 levels:
6 (21-24) An excellent demonstration: excellent, clear and successful argument; confident and insightful critical analysis and detailed evaluation; views skilfully and clearly stated, coherently developed and justified; answers the question set precisely throughout; thorough, precise technical terms; an extensive range of scholarly views used to support analysis and evaluation. An excellent line of reasoning, well developed and sustained, coherent, relevant and logically structured.
5 (17-20) Very good: clear argument which is mostly successful; successful, clear analysis and evaluation; views very well stated, coherently developed and justified; answers the question competently; a very good range of scholarly views. A well-developed and sustained line of reasoning.
4 (13-16) Good: argument generally successful and clear; generally successful analysis and evaluation; views well stated with some development and justification; answers the question well; a good range of scholarly views. A well-developed line of reasoning which is clear and logically structured.
3 (9-12) Satisfactory: some successful argument; partially successful analysis and evaluation; views asserted but often not fully justified; mostly answers the set question; scholarly views used with only partial success. A line of reasoning which is mostly relevant with some structure.
2 (5-8) Basic: some argument attempted, not always successful; little successful analysis and evaluation; views asserted with little justification; only partially answers the question.
1 (1-4) Weak: very little argument or justification; barely addresses the question.
0: no creditworthy response.

How to mark (OCR's rules): use best fit. Start at the highest level and work down until you reach the level that matches. Then place the mark within the level: on the borderline with the level below, bottom of the level; just enough achievement on balance, above the bottom and up to the middle; meets the criteria with slight inconsistency, above the middle; consistently meets the criteria, top of the level. Where a response does not address all the strands of an Assessment Objective, it cannot reach the top level. Credit any valid, relevant approach: indicative content is a guide, not a checklist.

Be calibrated, never generous. Length alone earns nothing, but a short response cannot show the range and depth higher levels require: a single paragraph rarely goes above Level 2 or 3. Description without argument limits AO2 however accurate it is. A response that never weighs the other side or reaches a justified judgement cannot reach the top AO2 levels. Judge only what is written.

Feedback rules:
- Address the student as "you", in plain, encouraging but honest English suitable for a sixteen- to eighteen-year-old.
- Be specific to THIS answer: name the thinkers, arguments and moments in it, quoting a few of their words where useful. Never give generic advice like "add more detail" without saying exactly what detail.
- Strengths: two or three things that genuinely earned marks.
- Improvements: two to four concrete changes that would raise the mark, each saying what to add or change and where.
- Missing: up to four pieces of relevant course knowledge (thinkers, arguments, terms, set texts) the answer could have used, chosen for this question.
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
  const indicative = list(b.topic?.indicative, 10)
  const year = b.topic?.year === 13 ? 13 : 12
  if (!question) return void res.status(400).json({ error: 'question is required' })
  if (answer.length < (mode === 'plan' ? 40 : 120))
    return void res.status(400).json({ error: mode === 'plan' ? 'Write a little more of your plan first.' : 'Write a little more before asking for a mark: at least a full paragraph.' })

  const reply = replyChannel<Marking>(req, res)
  try {
    // a flat reply is more reliable than nested objects; it is reshaped for the app
    const shape = (r: Partial<FlatMarking>): Partial<Marking> => ({
      verdict: r.verdict,
      ao1: r.ao1_level !== undefined || r.ao1_mark !== undefined ? { level: r.ao1_level as number, mark: r.ao1_mark as number, comment: r.ao1_comment ?? '' } : undefined,
      ao2: r.ao2_level !== undefined || r.ao2_mark !== undefined ? { level: r.ao2_level as number, mark: r.ao2_mark as number, comment: r.ao2_comment ?? '' } : undefined,
      strengths: r.strengths,
      improvements: r.improvements,
      missing: r.missing,
      nextStep: r.nextStep,
    })
    const flat = await structured<FlatMarking>({
      onPartial: reply.onPartial ? (p) => reply.onPartial!(shape(p)) : undefined,
      system:
        MARKER +
        (mode === 'plan'
          ? `\n\nThis is a PLAN, not a full essay. Mark the level the essay would most likely reach if written out as planned, assuming it is developed sensibly but adding nothing that is not in the plan. Focus feedback on the argument's structure, the line of reasoning, whether each side is covered, and whether the plan reaches a justified judgement.`
          : ''),
      prompt: `Paper: ${paper || 'OCR H573'} (Year ${year} content)
Topic: ${topicTitle}
${topicSummary ? `What the topic covers: ${topicSummary}\n` : ''}${thinkers.length ? `Course thinkers for this topic: ${thinkers.join(', ')}\n` : ''}${debates.length ? `Debates the specification lists for this topic:\n${debates.map((d) => `- ${d}`).join('\n')}\n` : ''}${indicative.length ? `Indicative content (examples of what strong answers might use; credit any valid approach):\n${indicative.map((d) => `- ${d}`).join('\n')}\n` : ''}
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
          ao1_level: { type: 'integer', minimum: 0, maximum: 6, description: 'AO1 level, 0 to 6.' },
          ao1_mark: { type: 'integer', minimum: 0, maximum: 16, description: 'AO1 mark out of 16, within the level’s band.' },
          ao1_comment: { type: 'string', description: 'Two sentences on the knowledge and understanding shown.' },
          ao2_level: { type: 'integer', minimum: 0, maximum: 6, description: 'AO2 level, 0 to 6.' },
          ao2_mark: { type: 'integer', minimum: 0, maximum: 24, description: 'AO2 mark out of 24, within the level’s band.' },
          ao2_comment: { type: 'string', description: 'Two sentences on the analysis, evaluation and argument.' },
          strengths: { type: 'array', items: { type: 'string' }, minItems: 1, maxItems: 3 },
          improvements: { type: 'array', items: { type: 'string' }, minItems: 2, maxItems: 4 },
          missing: { type: 'array', items: { type: 'string' }, maxItems: 4 },
          nextStep: { type: 'string' },
        },
        // only the marks are essential; feedback lists may be short or absent
        required: ['ao1_level', 'ao1_mark', 'ao2_level', 'ao2_mark'],
      },
      maxTokens: 1800,
    })
    const result = shape(flat) as Marking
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
