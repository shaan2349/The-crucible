import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { rateLimit } from 'express-rate-limit'
import { debateRouter } from './routes/debate.js'
import { reflectRouter } from './routes/reflect.js'
import { libraryRouter } from './routes/library.js'
import { trainRouter } from './routes/train.js'
import { oracleRouter } from './routes/oracle.js'
import { experimentsRouter } from './routes/experiments.js'
import { journeyRouter } from './routes/journey.js'
import { coachRouter } from './routes/coach.js'
import { examRouter } from './routes/exam.js'
import { modelFor } from './claude.js'
import { recentFailures, today } from './usage.js'
import { ACCOUNTS_ON, userIdOf } from './accounts.js'

const app = express()
const port = process.env.PORT ?? 8787
// Behind Render's proxy: trust its X-Forwarded-For so limits apply per
// visitor, not to the proxy itself.
app.set('trust proxy', 1)

// Websites and apps allowed to call this server. CLIENT_ORIGIN (comma-separated) adds
// more; the live site and local development are always allowed.
const allowedOrigins = [
  'https://crucible-e53r.onrender.com',
  'http://localhost:5173',
  'http://localhost:4173',
  // the iPhone and Android apps (Capacitor serves the app from these)
  'capacitor://localhost',
  'https://localhost',
  ...(process.env.CLIENT_ORIGIN ?? '').split(',').map((o) => o.trim()).filter(Boolean),
]
app.use(cors({ origin: allowedOrigins }))
app.use(express.json({ limit: '32kb' }))

// The Claude API key lives only in this process's env. Every route below
// spends it on the server's behalf, so this proxy needs its own limiter —
// without one, anyone who finds the endpoint can burn the key on your bill.
app.use(
  '/api',
  rateLimit({
    windowMs: 60 * 1000,
    limit: 20,
    standardHeaders: true,
    legacyHeaders: false,
  }),
)

// A daily allowance for the things that start real AI work. Each device
// sends a random id, so a class sharing one school connection doesn't share
// one allowance; a much larger cap per IP address stops anyone faking ids to
// get round it. Resets when the server restarts; a floor, not a fortress.
const DAILY_LIMIT = Number(process.env.DAILY_SESSION_LIMIT ?? 12)
const usage = new Map<string, { day: string; count: number }>()
// Coaching drills are short and frequent, so they have their own, larger allowance.
const COACH_DAILY_LIMIT = Number(process.env.COACH_DAILY_LIMIT ?? 40)
const COACH = new Set(['/api/claude/coach/question', '/api/claude/coach/thesis', '/api/claude/coach/paragraph', '/api/claude/coach/defend/objection', '/api/claude/coach/defend/review'])
const STARTS = new Set(['/api/claude/debate/select-opponents', '/api/claude/reflect/begin', '/api/claude/oracle/answer', '/api/claude/experiments/react', '/api/claude/journey/reply', '/api/claude/exam/mark'])
function deviceOf(req: express.Request): string | null {
  const id = req.get('x-crucible-device')
  return id && /^[a-z0-9]{16,40}$/.test(id) ? id : null
}
app.use(async (req, res, next) => {
  const coach = COACH.has(req.path)
  if (req.method !== 'POST' || !(STARTS.has(req.path) || coach) || !(DAILY_LIMIT > 0)) return next()
  const day = new Date().toISOString().slice(0, 10)
  const limit = coach ? COACH_DAILY_LIMIT : DAILY_LIMIT
  const kind = coach ? 'coach' : 'start'
  const ip = `ip:${kind}:${req.ip ?? 'unknown'}`
  // a signed-in student's allowance follows their account, whichever device they use
  const user = await userIdOf(req.get('authorization'))
  const device = deviceOf(req)
  const who = user ? `user:${kind}:${user}` : device ? `dev:${kind}:${device}` : null
  const keys: [string, number][] = who ? [[who, limit], [ip, limit * 10]] : [[ip, limit]]
  const countOf = (k: string) => {
    const u = usage.get(k)
    return u && u.day === day ? u.count : 0
  }
  if (keys.some(([k, limit]) => countOf(k) >= limit)) {
    res.status(429).json({ error: coach ? `You have used today's ${limit} coaching drills. They reset tomorrow; flashcards and notes still work.` : `You have reached today's limit of ${limit} sessions. It resets tomorrow; flashcards and notes still work.` })
    return
  }
  for (const [k] of keys) usage.set(k, { day, count: countOf(k) + 1 })
  if (usage.size > 50_000) usage.clear()
  // A start that failed, or was turned away (too short, say), shouldn't use up the visitor's allowance.
  res.on('finish', () => {
    if (res.statusCode < 400) return
    for (const [k] of keys) {
      const now = usage.get(k)
      if (now && now.day === day && now.count > 0) usage.set(k, { day, count: now.count - 1 })
    }
  })
  next()
})

// Feedback and reported mistakes. Kept in memory (the latest 500) and written
// to the server log, which survives restarts on Render. Reading it back needs
// FEEDBACK_KEY to be set on the server.
const feedback: { at: string; message: string; page?: string; ref?: string; kind?: string; device?: string }[] = []
const clean = (v: unknown, n: number) => (typeof v === 'string' && v.trim() ? v.trim().slice(0, n) : undefined)
app.post('/api/feedback', (req, res) => {
  const message = clean(req.body?.message, 2000)
  if (!message) {
    res.status(400).json({ error: 'Feedback needs a message.' })
    return
  }
  const item = { at: new Date().toISOString(), message, page: clean(req.body?.page, 200), ref: clean(req.body?.ref, 200), kind: clean(req.body?.kind, 40), device: deviceOf(req)?.slice(0, 6) }
  feedback.push(item)
  if (feedback.length > 500) feedback.shift()
  console.log('FEEDBACK', JSON.stringify(item))
  res.json({ ok: true })
})
app.get('/api/feedback', (req, res) => {
  const key = process.env.FEEDBACK_KEY
  if (!key || req.query.key !== key) {
    res.status(404).end()
    return
  }
  res.json({ count: feedback.length, items: [...feedback].reverse() })
})

app.use('/api/claude/debate', debateRouter)
app.use('/api/claude/reflect', reflectRouter)
app.use('/api/claude/library', libraryRouter)
app.use('/api/claude/train', trainRouter)
app.use('/api/claude/oracle', oracleRouter)
app.use('/api/claude/experiments', experimentsRouter)
app.use('/api/claude/journey', journeyRouter)
app.use('/api/claude/exam', examRouter)
app.use('/api/claude/coach', coachRouter)

app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

/** Open in a browser to see what is live: the version, which model each
 * part of the app uses, and what has been spent since the server woke. */
app.get('/api/status', (_req, res) => {
  res.json({
    version: (process.env.RENDER_GIT_COMMIT ?? 'local').slice(0, 7),
    models: {
      temple: modelFor('record_attack'),
      conversation: modelFor('record_conversation'),
      background: modelFor('select_opponents', 'light'),
    },
    accounts: ACCOUNTS_ON,
    spentSinceWaking: today(),
    recentUnusableReplies: recentFailures(),
  })
})

app.listen(port, () => {
  console.log(`Crucible server listening on :${port}`)
})
