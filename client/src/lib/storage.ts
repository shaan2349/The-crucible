import type { Debate, ReflectSession, TrainingStats } from '../types'
import type { BioResponse } from './api'
import { touched } from './changes'

const KEYS = {
  debates: 'crucible:debates',
  reflectSessions: 'crucible:reflectSessions',
  bios: 'crucible:bios',
  trainingStats: 'crucible:trainingStats',
  // Named for what actually uses it now (Debate.tsx's composer) — this
  // used to be Reflect's draft key back when Reflect and Debate were the
  // same screen. reflectDraft below is a distinct key for the real
  // Reflect screen's own composer, not a renamed alias of this one.
  debateDraft: 'crucible:debateDraft',
  reflectDraft: 'crucible:reflectDraft',
  preferences: 'crucible:preferences',
  onboarded: 'crucible:onboarded',
  interests: 'crucible:interests',
  trainTopics: 'crucible:trainTopics',
  oracle: 'crucible:oracle',
  experiments: 'crucible:experiments',
  journey: 'crucible:journey',
  academy: 'crucible:academy',
  academyDrafts: 'crucible:academyDrafts',
  quizzes: 'crucible:quizzes',
  notesRead: 'crucible:notesRead',
  year: 'crucible:year',
  cards: 'crucible:cards',
  studyTopics: 'crucible:studyTopics',
  cardLog: 'crucible:cardLog',
  device: 'crucible:device',
  coach: 'crucible:coach',
  coachDrafts: 'crucible:coachDrafts',
  mock: 'crucible:mock',
  mockResults: 'crucible:mockResults',
  defences: 'crucible:defences',
  syncMeta: 'crucible:syncMeta',
  aiConsent: 'crucible:aiConsent',
} as const

export type Language = 'simple' | 'standard' | 'scholarly'
export type Depth = 'quick' | 'normal' | 'deep'

export interface Preferences {
  theme: 'light' | 'dark' | 'system'
  fontSize: 'normal' | 'large'
  readingWidth: 'comfortable' | 'wide'
  reduceMotion: boolean
  /** How philosophers phrase their responses, across Debate, Reflect,
   * and Library — actually sent to the AI on every relevant request, not
   * just a cosmetic label. */
  language: Language
  /** How much a response elaborates — also sent to the AI, not cosmetic. */
  depth: Depth
  /** Independent of whether the browser supports speech synthesis — this
   * is the user's own choice to hide spoken-response controls even when
   * the browser could technically speak. */
  voiceEnabled: boolean
}

const DEFAULT_PREFERENCES: Preferences = {
  theme: 'system',
  fontSize: 'normal',
  readingWidth: 'comfortable',
  reduceMotion: false,
  language: 'standard',
  depth: 'normal',
  voiceEnabled: true,
}

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function save<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    touched(key)
  } catch {
    // storage full or unavailable — debate still works, just isn't persisted
  }
}

export function loadDebates(): Debate[] {
  return load<Debate[]>(KEYS.debates, [])
}
export function saveDebates(debates: Debate[]): void {
  save(KEYS.debates, debates)
}

export function loadBios(): Record<string, BioResponse> {
  return load<Record<string, BioResponse>>(KEYS.bios, {})
}
export function saveBios(bios: Record<string, BioResponse>): void {
  save(KEYS.bios, bios)
}

const DEFAULT_TRAINING_STATS: TrainingStats = {
  correct: 0,
  total: 0,
  sessions: [],
  streak: 0,
  lastSessionDate: null,
}

export function loadTrainingStats(): TrainingStats {
  // Merged over defaults, not just returned raw — older saved stats predate
  // the sessions/streak fields, and a partial object would otherwise crash
  // any code that reads them.
  return { ...DEFAULT_TRAINING_STATS, ...load<Partial<TrainingStats>>(KEYS.trainingStats, {}) }
}
export function saveTrainingStats(stats: TrainingStats): void {
  save(KEYS.trainingStats, stats)
}

const RECENT_TRAIN_TOPICS_LIMIT = 15

/** Topics from challenges the user actually attempted, most recent last
 * — sent back to the generator so it avoids repeating the same broad
 * theme. Only grows on a completed attempt, not on every challenge
 * merely shown, so browsing (without submitting) doesn't crowd out
 * genuine variety for no reason. */
export function loadRecentTrainTopics(): string[] {
  return load<string[]>(KEYS.trainTopics, [])
}
export function addRecentTrainTopic(topic: string | undefined): void {
  if (!topic?.trim()) return
  const next = [...loadRecentTrainTopics(), topic.trim()].slice(-RECENT_TRAIN_TOPICS_LIMIT)
  save(KEYS.trainTopics, next)
}

export function loadDebateDraft(): string | null {
  return load<string | null>(KEYS.debateDraft, null)
}
export function saveDebateDraft(text: string): void {
  save(KEYS.debateDraft, text)
}
export function clearDebateDraft(): void {
  try {
    localStorage.removeItem(KEYS.debateDraft)
  } catch {
    // ignore
  }
}

export function loadReflectDraft(): string | null {
  return load<string | null>(KEYS.reflectDraft, null)
}
export function saveReflectDraft(text: string): void {
  save(KEYS.reflectDraft, text)
}
export function clearReflectDraft(): void {
  try {
    localStorage.removeItem(KEYS.reflectDraft)
  } catch {
    // ignore
  }
}

export function loadReflectSessions(): ReflectSession[] {
  return load<ReflectSession[]>(KEYS.reflectSessions, [])
}
export function saveReflectSessions(sessions: ReflectSession[]): void {
  save(KEYS.reflectSessions, sessions)
}

export function loadPreferences(): Preferences {
  return { ...DEFAULT_PREFERENCES, ...load<Partial<Preferences>>(KEYS.preferences, {}) }
}
export function savePreferences(prefs: Preferences): void {
  save(KEYS.preferences, prefs)
}

export function hasOnboarded(): boolean {
  return load<boolean>(KEYS.onboarded, false)
}
export function markOnboarded(): void {
  save(KEYS.onboarded, true)
}

export function loadInterests(): string[] {
  return load<string[]>(KEYS.interests, [])
}
export function saveInterests(interests: string[]): void {
  save(KEYS.interests, interests)
}

/** Every key this app has ever written to localStorage — used by Settings'
 * "delete all data" and "export data" so neither silently misses a key. */
export function allDataKeys(): string[] {
  return Object.values(KEYS)
}

export function exportAllData(): Record<string, unknown> {
  const data: Record<string, unknown> = {}
  for (const key of allDataKeys()) {
    const raw = localStorage.getItem(key)
    if (raw !== null) {
      try {
        data[key] = JSON.parse(raw)
      } catch {
        data[key] = raw
      }
    }
  }
  return data
}

export function deleteAllData(): void {
  for (const key of allDataKeys()) {
    try {
      localStorage.removeItem(key)
    } catch {
      // ignore
    }
  }
}

/* --------------------------------- oracle --------------------------------- */

/** One day at the Oracle: the question, and the answer if one was given. */
export interface OracleDay {
  date: string // YYYY-MM-DD, the user's local day
  question: string
  context: string
  answer?: string
  reply?: string
  perspectives?: { philosopherId: string; view: string }[]
  followUp?: string
}

export function loadOracleDays(): OracleDay[] {
  return load<OracleDay[]>(KEYS.oracle, [])
}
export function saveOracleDays(days: OracleDay[]): void {
  save(KEYS.oracle, days.slice(-60))
}

/** A played thought experiment: the two choices, and the reply if it arrived. */
export interface ExperimentResult {
  choice: 'a' | 'b'
  twistChoice: 'a' | 'b'
  why?: string
  reading?: string
  reactions?: { philosopherId: string; text: string }[]
  question?: string
  at: number
}

export function loadExperiments(): Record<string, ExperimentResult> {
  return load<Record<string, ExperimentResult>>(KEYS.experiments, {})
}

export function saveExperiment(id: string, r: ExperimentResult): void {
  save(KEYS.experiments, { ...loadExperiments(), [id]: r })
}

/** A stop on the Journey once met. */
export interface JourneyStop {
  question?: string
  answer?: string
  reply?: string
  takeaway?: string
  experiment?: string
  at: number
}

export function loadJourney(): Record<string, JourneyStop> {
  return load<Record<string, JourneyStop>>(KEYS.journey, {})
}

export function saveJourneyStop(id: string, stop: JourneyStop): void {
  save(KEYS.journey, { ...loadJourney(), [id]: stop })
}

/* ------------------------------- the Academy ------------------------------- */

export interface EssayAttempt {
  questionId: string
  mode: 'essay' | 'plan'
  answer: string
  /** seconds spent writing, if the timer was used */
  seconds?: number
  marking: {
    verdict: string
    ao1: { level: number; mark: number; comment: string }
    ao2: { level: number; mark: number; comment: string }
    total: number
    strengths: string[]
    improvements: string[]
    missing: string[]
    nextStep: string
  }
  at: number
}

export function loadAttempts(): EssayAttempt[] {
  return load<EssayAttempt[]>(KEYS.academy, [])
}

export function saveAttempt(a: EssayAttempt): void {
  // keep the most recent 200 so storage never fills up
  save(KEYS.academy, [...loadAttempts(), a].slice(-200))
}

/** Unfinished answers, kept per question and mode so nothing typed is lost. */
export function loadDraft(questionId: string, mode: 'essay' | 'plan'): string {
  return load<Record<string, string>>(KEYS.academyDrafts, {})[`${questionId}|${mode}`] ?? ''
}

export function saveDraft(questionId: string, mode: 'essay' | 'plan', text: string): void {
  const all = load<Record<string, string>>(KEYS.academyDrafts, {})
  if (text.trim()) all[`${questionId}|${mode}`] = text
  else delete all[`${questionId}|${mode}`]
  save(KEYS.academyDrafts, all)
}

/** Best quiz score per topic, out of the number of questions. */
export function loadQuizScores(): Record<string, { best: number; of: number }> {
  return load<Record<string, { best: number; of: number }>>(KEYS.quizzes, {})
}
export function saveQuizScore(topic: string, score: number, of: number): void {
  const all = loadQuizScores()
  if (!all[topic] || score > all[topic].best) all[topic] = { best: score, of }
  save(KEYS.quizzes, all)
}

/** Topics whose revision notes have been read through. */
export function loadNotesRead(): string[] {
  return load<string[]>(KEYS.notesRead, [])
}
export function markNotesRead(topic: string): void {
  const all = loadNotesRead()
  if (!all.includes(topic)) save(KEYS.notesRead, [...all, topic])
}

/* ------------------------------ year and study ------------------------------ */

export function loadYear(): 12 | 13 | null {
  const y = load<number | null>(KEYS.year, null)
  return y === 12 || y === 13 ? y : null
}
export function saveYear(y: 12 | 13): void {
  save(KEYS.year, y)
}

/** The topics the student has covered in class, whose cards they are learning. Null = not chosen yet. */
export function loadStudyTopics(): string[] | null {
  return load<string[] | null>(KEYS.studyTopics, null)
}
export function saveStudyTopics(ids: string[]): void {
  save(KEYS.studyTopics, ids)
}

/** All unfinished essay and plan drafts, newest kept first by insertion. */
export function loadAllDrafts(): { questionId: string; mode: 'essay' | 'plan'; text: string }[] {
  const all = load<Record<string, string>>(KEYS.academyDrafts, {})
  return Object.entries(all).map(([k, text]) => {
    const [questionId, mode] = k.split('|')
    return { questionId, mode: mode as 'essay' | 'plan', text }
  })
}

/* --------------------------------- flashcards --------------------------------- */

/** Where a card sits in spaced repetition: its box (0 = still learning) and the day it is next due. */
export interface CardState {
  box: number
  due: string
  seen: number
  lapses: number
}

/** Days until a card is seen again, by box. A card in box 3 or above counts as known. */
export const CARD_INTERVALS = [0, 1, 3, 7, 14, 30, 60]
export const KNOWN_BOX = 3

export function dayString(d = new Date()): string {
  const y = d.getFullYear(), m = d.getMonth() + 1, day = d.getDate()
  return `${y}-${String(m).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}
function addDays(n: number): string {
  const d = new Date()
  d.setDate(d.getDate() + n)
  return dayString(d)
}

export function loadCardStates(): Record<string, CardState> {
  return load<Record<string, CardState>>(KEYS.cards, {})
}

/** Record an answer: known cards move up a box and wait longer; missed cards start again. */
export function rateCard(id: string, knew: boolean): CardState {
  const all = loadCardStates()
  const prev = all[id] ?? { box: 0, due: dayString(), seen: 0, lapses: 0 }
  const box = knew ? Math.min(prev.box + 1, CARD_INTERVALS.length - 1) : 0
  const next: CardState = {
    box,
    due: knew ? addDays(CARD_INTERVALS[box]) : dayString(),
    seen: prev.seen + 1,
    lapses: prev.lapses + (knew || prev.seen === 0 ? 0 : 1),
  }
  all[id] = next
  save(KEYS.cards, all)
  // a small log of days studied, for the streak
  const log = load<Record<string, number>>(KEYS.cardLog, {})
  const today = dayString()
  log[today] = (log[today] ?? 0) + 1
  save(KEYS.cardLog, log)
  return next
}

/** Days in a row (ending today or yesterday) with at least one card reviewed. */
export function cardStreak(): number {
  const log = load<Record<string, number>>(KEYS.cardLog, {})
  const d = new Date()
  if (!log[dayString(d)]) d.setDate(d.getDate() - 1)
  let n = 0
  while (log[dayString(d)]) {
    n++
    d.setDate(d.getDate() - 1)
  }
  return n
}

/** A random id for this device, sent with AI requests so each device gets its own daily allowance. */
export function deviceId(): string {
  let id = load<string | null>(KEYS.device, null)
  if (!id || !/^[a-z0-9]{16,40}$/.test(id)) {
    id = Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(36).padStart(2, '0')).join('').slice(0, 24)
    save(KEYS.device, id)
  }
  return id
}

/* ------------------------------- the essay coach ------------------------------- */

export type CoachDrill = 'question' | 'thesis' | 'paragraph'
export type HabitRatingStored = 'shown' | 'partly' | 'missing'

export interface CoachEntry {
  drill: CoachDrill
  /** the exam question id or paragraph task id */
  ref: string
  topic: string
  at: number
  /** question drill: spot on / nearly / missed it; thesis: checks passed out of 4 */
  rating?: string
  levelLike?: number
  habits?: Record<string, HabitRatingStored>
  rewrite?: boolean
}

const COACH_KEY = KEYS.coach
const COACH_DRAFTS_KEY = KEYS.coachDrafts

export function loadCoachLog(): CoachEntry[] {
  return load<CoachEntry[]>(COACH_KEY, [])
}
export function saveCoachEntry(e: CoachEntry): void {
  save(COACH_KEY, [...loadCoachLog(), e].slice(-300))
}

export function loadCoachDraft(key: string): string {
  return load<Record<string, string>>(COACH_DRAFTS_KEY, {})[key] ?? ''
}
export function saveCoachDraft(key: string, text: string): void {
  const all = load<Record<string, string>>(COACH_DRAFTS_KEY, {})
  if (text.trim()) all[key] = text
  else delete all[key]
  save(COACH_DRAFTS_KEY, all)
}

/** Average strength of each habit over the last ten coached paragraphs (2 shown, 1 partly, 0 missing). */
export function habitScores(): Record<string, number> | null {
  const recent = loadCoachLog()
    .filter((e) => e.drill === 'paragraph' && e.habits)
    .slice(-10)
  if (!recent.length) return null
  const totals: Record<string, number> = {}
  for (const e of recent)
    for (const [h, r] of Object.entries(e.habits!)) totals[h] = (totals[h] ?? 0) + (r === 'shown' ? 2 : r === 'partly' ? 1 : 0)
  for (const h of Object.keys(totals)) totals[h] = totals[h] / recent.length
  return totals
}

/* --------------------------------- mock exams --------------------------------- */

/** A mock paper in progress, kept so a reload or a closed tab loses nothing. */
export interface MockInProgress {
  paper: string
  startedAt: number
  questions: string[]
  answers: Record<string, string>
}

export interface MockResult {
  paper: string
  at: number
  minutes: number
  essays: { questionId: string; total: number; ao1: number; ao2: number; level1: number; level2: number }[]
  total: number
}

export function loadMockInProgress(): MockInProgress | null {
  return load<MockInProgress | null>(KEYS.mock, null)
}
export function saveMockInProgress(m: MockInProgress | null): void {
  if (m) save(KEYS.mock, m)
  else {
    try {
      localStorage.removeItem(KEYS.mock)
      touched(KEYS.mock)
    } catch {
      /* ignore */
    }
  }
}
export function loadMockResults(): MockResult[] {
  return load<MockResult[]>(KEYS.mockResults, [])
}
export function saveMockResult(r: MockResult): void {
  save(KEYS.mockResults, [...loadMockResults(), r].slice(-50))
}

/** Roughly which OCR level a 40-mark total sits in, using the combined AO1 and AO2 bands. */
export function levelForTotal(total: number): number {
  return total >= 34 ? 6 : total >= 27 ? 5 : total >= 20 ? 4 : total >= 14 ? 3 : total >= 7 ? 2 : total > 0 ? 1 : 0
}

/* ---------------------------- defend your judgement ---------------------------- */

export interface SavedDefence {
  topic: string
  debate: string
  judgement: string
  rounds: { thinker: string; objection: string; reply: string; rating?: string }[]
  outcome?: string
  revisedJudgement?: string
  at: number
}

export function loadDefences(): SavedDefence[] {
  return load<SavedDefence[]>(KEYS.defences, [])
}
export function saveDefence(d: SavedDefence): void {
  save(KEYS.defences, [...loadDefences(), d].slice(-100))
}
