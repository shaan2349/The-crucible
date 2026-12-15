import type { CouncilOutcome, ParticipationLevel } from '../types'
import type { Language, Depth } from './storage'
import { deviceId } from './storage'
import { authHeader } from './session'
import { ensureAiConsent } from './consent'

/** Sent on every request whose response is prose a user reads — Debate's
 * attack/verdict, Reflect's begin/respond/ending, Library's bio — so the
 * Settings preference actually changes what comes back, not just a label
 * nobody's request carries. */
export interface StyleParams {
  language?: Language
  depth?: Depth
}

// In local dev this stays empty and Vite's dev-server proxy (vite.config.ts)
// forwards /api to the backend. When client and server are deployed as
// separate services (e.g. Render static site + web service), this points
// at the backend's public URL, set at build time via a dashboard env var.
const API_BASE = import.meta.env.VITE_API_BASE_URL ?? ''

/**
 * The free server sleeps after a quiet spell and takes up to a minute to
 * wake. Knocking as soon as the app opens means it is usually awake by the
 * time someone asks their first question. Repeats every few minutes while
 * the app is open so it does not doze off mid-visit.
 */
let warmed = false
export function wakeServer() {
  if (warmed || typeof window === 'undefined') return
  warmed = true
  const knock = () => void fetch(`${API_BASE}/api/health`, { cache: 'no-store' }).catch(() => {})
  knock()
  window.setInterval(() => {
    if (!document.hidden) knock()
  }, 8 * 60 * 1000)
}

/** Long enough for the free server to wake from sleep (up to a minute), not so long a visitor waits forever. */
const WAIT_MS = 90_000
const UNREACHABLE = 'The philosophers could not be reached just now. Please try again in a moment.'
const TOO_SLOW = 'The philosophers are taking too long to answer. Please try again.'

/** What a visitor sees when something fails: plain words, never server jargon.
 * Messages meant for people (such as the daily limit) pass through unchanged. */
function forPeople(e: unknown): Error {
  const err = e as Error & { final?: boolean; timedOut?: boolean; status?: number }
  if (err?.timedOut) return Object.assign(new Error(TOO_SLOW), { final: true })
  if (err?.status && err.status < 500 && err.message && !/request failed|http \d/i.test(err.message)) return err
  return Object.assign(new Error(UNREACHABLE), { final: err?.final })
}

/** fetch that gives up after `ms` without an answer. */
async function fetchWithin(url: string, init: RequestInit, ms = WAIT_MS) {
  const ctrl = new AbortController()
  const timer = window.setTimeout(() => ctrl.abort(), ms)
  try {
    return await fetch(url, { ...init, signal: ctrl.signal })
  } catch (e) {
    if (ctrl.signal.aborted) throw Object.assign(new Error(TOO_SLOW), { timedOut: true, final: true })
    throw e
  } finally {
    window.clearTimeout(timer)
  }
}

async function postJSON<T>(path: string, body: unknown, attempts = 3): Promise<T> {
  let lastErr: unknown
  // every route that reaches the AI is under /claude; nothing is sent without permission
  if (path.startsWith('/claude')) await ensureAiConsent()
  for (let i = 0; i < attempts; i++) {
    try {
      const res = await fetchWithin(`${API_BASE}/api${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Crucible-Device': deviceId(), ...authHeader() },
        body: JSON.stringify(body),
      })
      let data: unknown
      try {
        data = await res.json()
      } catch {
        throw new Error(`Response wasn't valid JSON (HTTP ${res.status})`)
      }
      if (!res.ok) {
        const message = (data as { error?: string } | null)?.error ?? `Request failed (HTTP ${res.status})`
        // A refusal like "today's limit reached" or a bad request won't
        // change on retry; only server hiccups and network failures are retried.
        if (res.status < 500) throw Object.assign(new Error(message), { final: true, status: res.status })
        throw Object.assign(new Error(message), { status: res.status })
      }
      return data as T
    } catch (e) {
      lastErr = e
      if ((e as { final?: boolean }).final) break
      if (i < attempts - 1) await new Promise((r) => setTimeout(r, 500 * (i + 1)))
    }
  }
  throw forPeople(lastErr)
}

/**
 * Like postJSON, but the reply arrives as it is written: `onPartial`
 * receives the reply so far (fields may be missing or half-finished) and the
 * promise resolves with the finished reply. If streaming fails before any
 * words arrive, it quietly falls back to an ordinary request.
 */
async function postStream<T>(path: string, body: unknown, onPartial: (partial: Partial<T>) => void): Promise<T> {
  let heard = false
  await ensureAiConsent()
  try {
    const res = await fetchWithin(`${API_BASE}/api${path}?stream=1`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'text/event-stream', 'X-Crucible-Device': deviceId(), ...authHeader() },
      body: JSON.stringify(body),
    })
    const isStream = (res.headers.get('content-type') ?? '').includes('text/event-stream')
    // a server that does not stream answers in one piece
    if (res.ok && !isStream) return (await res.json()) as T
    if (!res.ok || !res.body) {
      let message = `Request failed (HTTP ${res.status})`
      try {
        message = ((await res.json()) as { error?: string }).error ?? message
      } catch {
        /* not JSON */
      }
      if (res.status < 500 && res.status !== 0) throw Object.assign(new Error(message), { final: true, status: res.status })
      throw Object.assign(new Error(message), { status: res.status })
    }
    const reader = res.body.pipeThrough(new TextDecoderStream()).getReader()
    let buffer = ''
    for (;;) {
      // if the words stop arriving for a minute, give up rather than wait forever
      let stall = 0
      const { value, done } = await Promise.race([
        reader.read(),
        new Promise<never>((_, reject) => {
          stall = window.setTimeout(() => reject(Object.assign(new Error(TOO_SLOW), { timedOut: true, final: true })), 60_000)
        }),
      ]).finally(() => window.clearTimeout(stall))
      if (done) break
      buffer += value
      let cut: number
      while ((cut = buffer.indexOf('\n\n')) >= 0) {
        const block = buffer.slice(0, cut)
        buffer = buffer.slice(cut + 2)
        const name = /^event: (.*)$/m.exec(block)?.[1]
        const data = /^data: (.*)$/m.exec(block)?.[1]
        if (!name || data === undefined) continue
        const parsed = JSON.parse(data)
        if (name === 'partial') {
          heard = true
          onPartial(parsed as Partial<T>)
        } else if (name === 'done') {
          return parsed as T
        } else if (name === 'error') {
          throw Object.assign(new Error(parsed?.error ?? 'Claude request failed'), { heard: true })
        }
      }
    }
    throw new Error('The reply was cut off')
  } catch (e) {
    if ((e as { final?: boolean }).final || heard) throw forPeople(e)
    // nothing arrived: an older server, or a proxy that will not stream
    return postJSON<T>(path, body)
  }
}

export interface SelectOpponentsResponse {
  ids: string[]
}
/** With `course`, opponents are chosen from that course topic's thinkers where they genuinely disagree. */
export function selectOpponents(claim: string, course?: { topic: string; thinkers: string[] }) {
  return postJSON<SelectOpponentsResponse>('/claude/debate/select-opponents', { claim, ...(course ? { course } : {}) })
}

export interface DecomposeResponse {
  conclusion: string
  premises: { id: string; text: string }[]
}
export function decompose(claim: string) {
  return postJSON<DecomposeResponse>('/claude/debate/decompose', { claim })
}

export interface AttackResponse {
  targetPremiseId: string
  text: string
  spokenText: string
}
export function attack(params: {
  claim: string
  conclusion: string
  premises: { id: string; text: string; status: string }[]
  philosopherId: string
  priorRounds: { round: number; userResponse: string | null; attacks?: { philosopherId: string; targetPremiseId: string; text: string }[] }[]
  sameRoundAttacks?: { philosopherId: string; text: string }[]
  /** Premises this objection may target, so every column gets tested. */
  allowedTargets?: string[]
} & StyleParams, onPartial?: (partial: Partial<AttackResponse>) => void) {
  return onPartial ? postStream<AttackResponse>('/claude/debate/attack', params, onPartial) : postJSON<AttackResponse>('/claude/debate/attack', params)
}

export interface EvaluateResponse {
  statuses: { id: string; status: string; reason?: string; revisedText?: string }[]
  revisedConclusion?: string
  note: string
}
export function evaluate(params: {
  claim: string
  conclusion: string
  premises: { id: string; text: string; status: string }[]
  lastRoundAttacks: { philosopherId: string; targetPremiseId: string; text: string }[]
  userResponse: string
} & StyleParams) {
  return postJSON<EvaluateResponse>('/claude/debate/evaluate', params)
}

export interface VerdictResponse {
  weakestPremiseId: string
  weakestReason: string
  leanedFramework: string
  sharpenedClaim: string
  outcome: CouncilOutcome
}
export function fetchVerdict(params: {
  claim: string
  conclusion: string
  premises: { id: string; text: string; status: string }[]
  rounds: { round: number; attacks: { philosopherId: string; text: string }[]; userResponse: string | null }[]
  participationLevel: ParticipationLevel
} & StyleParams) {
  return postJSON<VerdictResponse>('/claude/debate/verdict', params)
}

/* -------------------------------- reflect -------------------------------- */

export interface BeginReflectionResponse {
  philosopherIds: string[]
  openings: { philosopherId: string; take: string }[]
}
export function beginReflection(situation: string, style?: StyleParams, seats?: { withIds?: string[]; only?: boolean }) {
  return postJSON<BeginReflectionResponse>('/claude/reflect/begin', { situation, ...style, ...seats })
}

export interface RespondReflectionResponse {
  text: string
  spokenText: string
}
export function respondReflection(params: {
  situation: string
  openings: Record<string, string>
  rounds: { round: number; turns: { philosopherId: string; text: string }[]; userMessage: string | null }[]
  philosopherId: string
  userMessage?: string
  /** What others at the table already said this round, so this philosopher can answer them. */
  sameRoundTurns?: { philosopherId: string; text: string }[]
  /** A philosopher id when the user spoke to one person, or 'all'. */
  addressedTo?: string
} & StyleParams) {
  return postJSON<RespondReflectionResponse>('/claude/reflect/respond', params)
}

export interface DiscussResponse {
  turns: Required<Pick<import('../types').ReflectTurn, 'philosopherId' | 'text' | 'spokenText' | 'to' | 'mood' | 'reactions'>>[]
}
/** The next stretch of conversation at the table, written in one go: only those with something to say speak. */
export function discussReflection(params: {
  situation: string
  openings: Record<string, string>
  rounds: { round: number; turns: { philosopherId: string; text: string }[]; userMessage: string | null }[]
  philosopherIds: string[]
  userMessage: string
  addressedTo: string
  level: import('../types').TableLevel
}, onPartial?: (partial: Partial<DiscussResponse>) => void) {
  return onPartial ? postStream<DiscussResponse>('/claude/reflect/discuss', params, onPartial) : postJSON<DiscussResponse>('/claude/reflect/discuss', params)
}

export interface EndReflectionResponse {
  tension: string
  whatMatters: string
  perspectives: { philosopherId: string; summary: string }[]
  question: string
}
export function endReflection(params: {
  situation: string
  openings: Record<string, string>
  rounds: { round: number; turns: { philosopherId: string; text: string }[]; userMessage: string | null }[]
} & StyleParams) {
  return postJSON<EndReflectionResponse>('/claude/reflect/ending', params)
}

export interface BioResponse {
  positioning: string
  overview: string
  lifeAndContext: string
  works: string
  legacy: string
  coreIdeas: string[]
  modernTakes: { topic: string; take: string }[]
  conversationStarters: string[]
}
export function fetchBio(philosopherId: string, style?: StyleParams) {
  return postJSON<BioResponse>('/claude/library/bio', { philosopherId, ...style })
}

export interface CompareResponse {
  positionA: string
  positionB: string
  keyDisagreement: string
  sharedGround: string
}
export function compareThinkers(philosopherAId: string, philosopherBId: string, topic: string) {
  return postJSON<CompareResponse>('/claude/library/compare', { philosopherAId, philosopherBId, topic })
}

export interface SearchResponse {
  matches: { philosopherId: string; reason: string }[]
}
export function searchThinkers(query: string) {
  return postJSON<SearchResponse>('/claude/library/search', { query })
}

export type TrainLevel = 'easy' | 'medium' | 'hard'
export type TrainExerciseType = 'deconstruct' | 'construct' | 'spot-flaw' | 'steelman' | 'framework-lens' | 'premise-audit'

export interface TrainGenerateResponse {
  exerciseType: TrainExerciseType
  topic?: string
  passage?: string // deconstruct, spot-flaw
  conclusion?: string // construct
  claim?: string // steelman
  scenario?: string // framework-lens
  framework?: string // framework-lens
  argument?: string // premise-audit
  premises?: { id: string; text: string }[] // premise-audit
}
export function generateChallenge(level: TrainLevel, exerciseType: TrainExerciseType, recentTopics?: string[]) {
  return postJSON<TrainGenerateResponse>('/claude/train/generate', { level, exerciseType, recentTopics })
}

export interface TrainScoreResponse {
  score: number
  feedback: string
  trueConclusion?: string // deconstruct
  truePremises?: string[] // deconstruct
  actualFlaw?: string // spot-flaw
  modelPick?: string // premise-audit
}
export function scoreChallenge(params: {
  exerciseType: TrainExerciseType
  passage?: string
  conclusion?: string
  claim?: string
  scenario?: string
  framework?: string
  argument?: string
  premises?: { id: string; text: string }[]
  userConclusion?: string
  userPremises?: string[]
  userAnswer?: string
  userArgument?: string
  userPremiseId?: string
  userExplanation?: string
}) {
  return postJSON<TrainScoreResponse>('/claude/train/score', params)
}

/* -------------------------------- oracle -------------------------------- */

export interface OracleQuestion {
  question: string
  context: string
  domain: string
}
export function fetchOracleQuestion(recentQuestions: string[]) {
  return postJSON<OracleQuestion>('/claude/oracle/question', { recentQuestions })
}

export interface OracleReply {
  reply: string
  perspectives: { philosopherId: string; view: string }[]
  followUp: string
}
export function answerOracle(question: string, answer: string, style?: StyleParams) {
  return postJSON<OracleReply>('/claude/oracle/answer', { question, answer, ...style })
}

export interface ExperimentReply {
  reading: string
  reactions: { philosopherId: string; text: string }[]
  question: string
}
/** Two philosophers respond to the visitor's choices in a thought experiment. */
export function reactToExperiment(params: {
  title: string
  setup: string
  question: string
  choice: string
  twist: string
  twistQuestion: string
  twistChoice: string
  why?: string
  thinkers?: string[]
} & StyleParams, onPartial?: (partial: Partial<ExperimentReply>) => void) {
  return onPartial ? postStream<ExperimentReply>('/claude/experiments/react', params, onPartial) : postJSON<ExperimentReply>('/claude/experiments/react', params)
}

export interface JourneyOpening {
  setting: string
  greeting: string
  question: string
}
/** How a thinker greets you on the Journey, and the question they ask. */
export function openJourneyStop(philosopherId: string, style?: StyleParams) {
  return postJSON<JourneyOpening>('/claude/journey/open', { philosopherId, ...style })
}
/** The thinker's reply to your answer, and one idea to carry on. */
export function replyJourneyStop(params: { philosopherId: string; question: string; answer: string } & StyleParams, onPartial?: (partial: Partial<{ reply: string; takeaway: string }>) => void) {
  return onPartial ? postStream<{ reply: string; takeaway: string }>('/claude/journey/reply', params, onPartial) : postJSON<{ reply: string; takeaway: string }>('/claude/journey/reply', params)
}

/* ----------------------------------- exam ---------------------------------- */

export interface Marking {
  mode: 'essay' | 'plan'
  verdict: string
  ao1: { level: number; mark: number; comment: string }
  ao2: { level: number; mark: number; comment: string }
  total: number
  strengths: string[]
  improvements: string[]
  missing: string[]
  nextStep: string
}
/** Marks a 40-mark essay or plan for OCR A Level Religious Studies, the way an examiner would. */
export function markEssay(
  params: {
    question: string
    answer: string
    mode: 'essay' | 'plan'
    topic: { title: string; summary: string; debates: string[]; thinkers: string[]; paper: string; year: 12 | 13; indicative?: string[] }
  },
  onPartial?: (partial: Partial<Marking>) => void,
) {
  return onPartial ? postStream<Marking>('/claude/exam/mark', params, onPartial) : postJSON<Marking>('/claude/exam/mark', params)
}

/** Send feedback or a reported mistake. Fire and forget: it never throws. */
export async function sendFeedback(message: string, context: { page?: string; ref?: string; kind?: string } = {}): Promise<boolean> {
  try {
    const res = await fetchWithin(`${API_BASE}/api/feedback`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Crucible-Device': deviceId(), ...authHeader() },
      body: JSON.stringify({ message: message.slice(0, 2000), ...context }),
    }, 20_000)
    return res.ok
  } catch {
    return false
  }
}

/* ------------------------------- the essay coach ------------------------------- */

export interface CoachTopic {
  title: string
  thinkers: string[]
  debates: string[]
}

export interface QuestionFeedback {
  rating: 'spot on' | 'nearly' | 'missed it'
  keyTerms: string
  demand: string
  trap: string
  tip: string
}

export interface ThesisFeedback {
  checks: { answers: boolean; position: boolean; reason: boolean; precise: boolean }
  comments: { answers: string; position: string; reason: string; precise: string }
  verdict: string
  tip: string
}

export type HabitRating = 'shown' | 'partly' | 'missing'
export interface ParagraphFeedback {
  habits: Record<'focus' | 'knowledge' | 'evaluation' | 'scholars' | 'objection' | 'judgement', { rating: HabitRating; comment: string }>
  levelLike: number
  strength: string
  oneChange: string
  progress?: { improved: string[]; still: string[] }
}

export function coachQuestion(params: { question: string; keyTerms: string; demand: string; topic: CoachTopic }, onPartial: (p: Partial<QuestionFeedback>) => void) {
  return postStream<QuestionFeedback>('/claude/coach/question', params, onPartial)
}

export function coachThesis(params: { question: string; thesis: string; topic: CoachTopic }, onPartial: (p: Partial<ThesisFeedback>) => void) {
  return postStream<ThesisFeedback>('/claude/coach/thesis', params, onPartial)
}

export function coachParagraph(params: { task: string; paragraph: string; previous?: string; topic: CoachTopic }, onPartial: (p: Partial<ParagraphFeedback>) => void) {
  return postStream<ParagraphFeedback>('/claude/coach/paragraph', params, onPartial)
}

export interface Objection {
  thinker: string
  objection: string
}
export interface DefenceRound {
  thinker: string
  objection: string
  reply: string
}
export interface DefenceReview {
  outcome: 'held' | 'refined' | 'weakened'
  verdict: string
  rounds: { rating: 'strong' | 'adequate' | 'weak'; comment: string }[]
  best: number
  revisedJudgement: string
  advice: string
}

export function defendObjection(params: { debate: string; judgement: string; rounds: DefenceRound[]; topic: CoachTopic }, onPartial: (p: Partial<Objection>) => void) {
  return postStream<Objection>('/claude/coach/defend/objection', params, onPartial)
}
export function defendReview(params: { debate: string; judgement: string; rounds: DefenceRound[]; topic: CoachTopic }, onPartial: (p: Partial<DefenceReview>) => void) {
  return postStream<DefenceReview>('/claude/coach/defend/review', params, onPartial)
}
