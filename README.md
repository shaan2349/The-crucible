# The Crucible

A revision app for **OCR A Level Religious Studies (H573)**: Philosophy of
Religion (01), Religion and Ethics (02) and Developments in Christian Thought
(03). It opens on a moonlit 3D hill; each building does one job.

Live: https://crucible-e53r.onrender.com · server status: https://crucible-server-3m56.onrender.com/api/status

## The hill

| Place | What it does | Route |
| --- | --- | --- |
| The Library | Every topic (30), in three tabs: full notes with an Evaluate box per section, the A* layer and the thinkers; its flashcards; practice. A short guide to revising sits at the top. | `/app/course` |
| The Oracle | Flashcards with spaced repetition: every topic, split into parts that follow the specification, 1,211 cards. Study a part or a whole topic, review everything due, or scroll the full list with answers hidden. | `/app/cards` |
| The Academy | Short coached drills (read the question, thesis, paragraph and rewrite), full essays and plans marked to OCR’s levels, a question bank (180 questions), and timed mock papers. | `/app/coach`, `/app/academy`, `/app/mock` |
| The Temple | Defend your judgement: state a judgement on a specification debate and answer three course thinkers’ objections in writing. The spoken 3D debate is still at `/app/debate`. | `/app/defend` |
| The Symposium | Talk a topic through with its thinkers around a 3D table. | `/app/symposium` |
| Hall of Minds | A 3D gallery of every thinker on the course, and more. | `/app/hall` |

A line on the hill shows cards due and a focus topic. Your progress (`/app/profile`)
shows streak, notes read, cards per paper, essays, habits and mocks. Teachers can
review every note, card and quiz question, and flag mistakes, at `/app/review`.
Everything a student writes stays on their device.

## Structure

- `client/` — Vite + React + TypeScript + Tailwind v4.
  - `src/data/syllabus.ts` — the specification: topics, years, thinkers and debates in OCR’s wording.
  - `src/data/notes/full/` — the notes (about 31,000 words), plus `deeper.ts` and `specExtras.ts`, which cover every item the specification names.
  - `src/data/cards/sub/` — the flashcards by topic and part; `specExtras.ts` adds specification items to each part.
  - `src/data/depth/` — the A* layer (lines of argument, scholars in conversation, set texts, mistakes, links), also sent to the marker as indicative content.
  - `src/data/drills/` — paragraph drills (30 with model paragraphs, plus one per specification debate); `examQuestions.ts` — 180 questions.
  - `src/screens/` — one file per place; `src/lib/review.ts` (spaced repetition), `focus.ts`, `storage.ts`.
- `server/` — Express backend that holds the Claude API key.
  - `src/routes/exam.ts` — essay marking with OCR’s official level descriptors; `coach.ts` — drills and Defend your judgement.

## Running locally

```bash
# terminal 1
cd server
cp .env.example .env   # fill in ANTHROPIC_API_KEY
npm install
npm run dev            # http://localhost:8787

# terminal 2
cd client
npm install
npm run dev            # http://localhost:5173, proxies /api to :8787
```

## Settings (server environment)

| Variable | Default | What it does |
| --- | --- | --- |
| `ANTHROPIC_API_KEY` | none | Required. Never sent to the browser. |
| `CLAUDE_MODEL` | `claude-opus-5-5` | Model for everything a philosopher says. |
| `CLAUDE_LIGHT_MODEL` | `claude-haiku-5-5` | Cheaper model for hidden jobs: choosing opponents, splitting premises, search. |
| `DAILY_SESSION_LIMIT` | `12` | New debates, symposiums and Oracle answers per visitor per day. `0` turns it off. |
| `COACH_DAILY_LIMIT` | `40` | Coaching drills and essay feedback per student per day. |
| `SUPABASE_URL`, `SUPABASE_ANON_KEY` | none | Optional. With accounts on, a signed-in student's daily allowance follows their account instead of their device. |
| `CLIENT_ORIGIN` | none | Extra website addresses allowed to call the server (comma-separated). The live site and localhost are always allowed. |

Every request is also rate limited to 20 per minute per visitor. Set a monthly
spending cap in the Anthropic console as the final safeguard.

## Privacy and AI permission

- `/privacy` is the privacy policy (`client/src/screens/Privacy.tsx`). Set `VITE_CONTACT_EMAIL` on the static site to show a contact address; the app stores need one. Update the policy, and `UPDATED` in that file, whenever what is collected changes.
- Nothing reaches the AI until the student agrees: every request under `/api/claude` waits for `ensureAiConsent()` (`client/src/lib/consent.ts`), which opens `ConsentDialog` the first time. Raising `VERSION` there asks everyone again. Students can withdraw it in Settings.

## Accounts and sync

Optional, and off until Supabase is set up (DEPLOY.md, Step D). The client
reads `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` at build time; without
them the sign-in code is never loaded.

- `client/src/lib/account.ts`: sign in with an emailed code, sync, sign out, delete account.
- `client/src/lib/merge.ts`: how this device and the account combine. Collections are combined (cards keep the more-reviewed copy; notes read, essays and results are merged); single settings go to whichever copy changed last.
- `client/src/lib/changes.ts`: records when each saved value last changed, so a save triggers a sync a moment later.
- `supabase/schema.sql`: the one table (`progress`, a row per student), its access rules and the delete-account function.

## iPhone and Android apps

See [APP_STORE.md](./APP_STORE.md). `npm run build:native` in `client/` builds the app's copy of the site and copies it into `client/ios` and `client/android`; the GitHub workflow builds the iPhone app and uploads it to TestFlight without a Mac.

## Deploying

See [DEPLOY.md](./DEPLOY.md): dashboard-only steps for Render. Once set up,
every push to the tracked branch redeploys the app automatically.

## Design decisions worth knowing

- **Structured output through one tool call.** `server/src/claude.ts` offers one tool with `tool_choice: auto` (parallel calls disabled) and merges a reply split across calls. Flat reply schemas are used where nesting proved unreliable (essay marking).
- **Calibration.** On three test essays the marker gives 6, 19 and 30 out of 40, repeatably; paragraph drills place typical paragraphs at Level 3 and top-band ones at Level 4–5. Calibrate against the teacher’s marked essays before relying on it.
- **Costs.** About 2p per essay marked, about 1p per drill. Drills have their own allowance (40 a day per device); other AI starts 12.
- **Accuracy.** Every quotation and its source has been checked; the notes and cards were checked line by line against the H573 specification. The teacher should still review them (`/app/review`).

## Next session: start here

Waiting on others: the teacher’s marked essays (to calibrate marking), a teacher
review of notes and cards, `FEEDBACK_KEY` set on Render to read feedback, a few
classmates trying it, and a monthly spending cap in the Anthropic console.

Later: accounts and sync across devices, a class view for teachers, a small
database for feedback and usage, an iPhone app.
