# Putting The Crucible on the App Store

The iPhone app is the same React app, wrapped with
[Capacitor](https://capacitorjs.com). It carries its own copy of the site, so
notes, flashcards and quizzes work offline; AI features call the live server.

- `client/capacitor.config.ts`: the app's name, ID (`uk.thecrucible.app`) and colours.
- `client/ios/`, `client/android/`: the native projects (generated; rarely edited by hand).
- `client/.env.native`: settings baked into the app build (`npm run build:native`).
- `client/src/native.ts`: runs only in the apps. It opens on the hill, styles the status bar, and backs up progress to the app's own storage (iOS can clear a web view's storage when a phone is short of space).
- `client/assets/`: the icon and launch-screen sources. After changing them: `npx @capacitor/assets@4.0.0 generate` in `client/`.
- `.github/workflows/ios-testflight.yml`: builds the iPhone app on GitHub's Macs and uploads it to TestFlight. **No Mac needed.**

## How updates work

- **Server changes** (AI marking, drills, limits) reach the app as soon as Render redeploys.
- **Changes to notes, flashcards or screens** need a new build: run the workflow, then submit the build for review in App Store Connect (usually about a day). Save small fixes up and release every week or two.
- The website keeps updating on every push, as before.

## One-time setup

An adult has to hold the Apple developer account. Apple won't enrol under-18s.

0. **Make the working branch the default** so GitHub shows the build workflow: the repository → Settings → General → Default branch → switch to `claude/wonderful-davinci-b6zazd` → Update. (GitHub only offers “Run workflow” for workflows on the default branch. That branch already contains everything on the old default.)

1. **Join the Apple Developer Program** ($99 a year) at developer.apple.com/programs, as an individual. The seller name shown on the App Store is that person's name.
2. **Create the app in App Store Connect** (appstoreconnect.apple.com → Apps → + → New App):
   - Platform iOS, name “The Crucible” (pick another if taken), language English (UK)
   - Bundle ID: register `uk.thecrucible.app` first under developer.apple.com → Certificates, IDs & Profiles → Identifiers → +. If that ID is taken, choose another and change `appId` in `client/capacitor.config.ts` and `PRODUCT_BUNDLE_IDENTIFIER` in `client/ios/App/App.xcodeproj/project.pbxproj`.
   - SKU: anything, e.g. `crucible1`
3. **Make an API key** for the build robot: App Store Connect → Users and Access → Integrations → App Store Connect API → Team Keys → +. Give it the **Admin** role (needed so it can create the signing certificate). Download the `.p8` file. You can only download it once. Note the **Key ID** and the **Issuer ID** shown above the list.
4. **Find the Team ID**: developer.apple.com → Account → Membership details.
5. **Add four secrets to GitHub**: the repository → Settings → Secrets and variables → Actions → New repository secret:
   - `APPLE_TEAM_ID`: the Team ID
   - `ASC_KEY_ID`: the Key ID
   - `ASC_ISSUER_ID`: the Issuer ID
   - `ASC_PRIVATE_KEY`: open the `.p8` file in a text editor and paste all of it, including the BEGIN and END lines

   Never paste these anywhere else, including into a chat.
6. **Optional variables** (same page, **Variables** tab; these are public values): `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to turn on accounts in the app, and `VITE_CONTACT_EMAIL` for the privacy page.

## Each release

1. GitHub → **Actions** → “iPhone app → TestFlight” → **Run workflow** (pick the branch). It takes about 15 minutes.
2. In App Store Connect → the app → **TestFlight**, the build appears once Apple has processed it. Add yourself and friends as testers (Internal Testing works straight away; External Testing needs a quick review) and try it with the TestFlight app.
3. When it's good, go to the **App Store** tab, choose the build and **Submit for Review**.

If the workflow fails, open the run and read the red step. The first step says if a secret is missing.

## The App Store listing (first time)

- **Screenshots**: 6.9-inch iPhone (1320 × 2868) at least. Take them on a big iPhone running the TestFlight build: the hill, a revision guide, flashcards, essay feedback.
- **Description**: what it does, in plain words. Say it is “for OCR A Level Religious Studies (H573)” and “not affiliated with or endorsed by OCR”. Don't use OCR's logo.
- **Privacy Policy URL**: `https://crucible-e53r.onrender.com/privacy`
- **Support URL**: the same page, or a simple page with a contact email.
- **Age rating**: answer the questionnaire honestly (no violence, no gambling and so on). Under “unrestricted web access” and AI-generated content, mention that AI feedback is limited to revision answers.
- **Category**: Education.
- **App Privacy** (“nutrition label”), with accounts switched on:
  - *Contact info → Email address*: collected, linked to the user, used for App Functionality. Not used for tracking.
  - *User content → Other user content* (essays and answers sent for AI feedback, and saved progress): collected, linked to the user if signed in, used for App Functionality. Not used for tracking.
  - *Identifiers → Device ID*: the random code used for daily AI limits. App Functionality, not linked to identity, not tracking.
  - No tracking, no advertising, no analytics.
- **Review notes**: explain that accounts are optional, the app works without signing in, and AI features ask permission first. If reviewers need an account, give them a test email they can receive codes at, or say “no sign-in required”.

## Android (Google Play)

The `client/android` project is ready too. Building it needs Android Studio, or a similar GitHub workflow (not added yet). Google Play charges a one-off $25 and also needs an adult account holder. New personal accounts must run a closed test with at least 12 testers for 14 days before the app can go public.
