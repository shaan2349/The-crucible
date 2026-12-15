import { Suspense, lazy, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { liftVeil } from './night/veil'
import { LampLoading } from './night/LampLoading'
import { Landing } from './screens/Landing'
import { ConsentDialog } from './night/ConsentDialog'
import { AppShell } from './components/AppShell'
const Debate = lazy(() => import('./screens/Debate').then((m) => ({ default: m.Debate })))
const Profile = lazy(() => import('./screens/Profile').then((m) => ({ default: m.Profile })))
const Privacy = lazy(() => import('./screens/Privacy').then((m) => ({ default: m.Privacy })))
const Settings = lazy(() => import('./screens/Settings').then((m) => ({ default: m.Settings })))
import { Sanctuary } from './screens/Sanctuary'
const Symposium = lazy(() => import('./screens/Symposium').then((m) => ({ default: m.Symposium })))
const Hall = lazy(() => import('./screens/Hall').then((m) => ({ default: m.Hall })))
const Course = lazy(() => import('./screens/Course').then((m) => ({ default: m.Course })))
const Academy = lazy(() => import('./screens/Academy').then((m) => ({ default: m.Academy })))
const Cards = lazy(() => import('./screens/Cards').then((m) => ({ default: m.Cards })))
const Coach = lazy(() => import('./screens/Coach').then((m) => ({ default: m.Coach })))
const Mock = lazy(() => import('./screens/Mock').then((m) => ({ default: m.Mock })))
const Defend = lazy(() => import('./screens/Defend').then((m) => ({ default: m.Defend })))
const Review = lazy(() => import('./screens/Review').then((m) => ({ default: m.Review })))
import { DuotoneDefs } from './components/DuotoneDefs'
import { DebateProvider } from './context/DebateContext'
import { ReflectProvider } from './context/ReflectContext'
import { PreferencesProvider } from './context/PreferencesContext'

/** Places drawn in 3D lift the veil themselves once drawn; every other page lifts it straight away. */
const SELF_LIFTING = ['/app', '/app/symposium', '/app/hall']
function VeilOnRouteChange() {
  const { pathname } = useLocation()
  useEffect(() => {
    if (SELF_LIFTING.includes(pathname.replace(/\/$/, '') || '/')) return
    const t = window.setTimeout(liftVeil, 250)
    return () => window.clearTimeout(t)
  }, [pathname])
  return null
}

function App() {
  return (
    <BrowserRouter>
      <DuotoneDefs />
      <VeilOnRouteChange />
      <ConsentDialog />
      <PreferencesProvider>
        <DebateProvider>
          <ReflectProvider>
            <Suspense fallback={<LampLoading />}>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/onboarding" element={<Navigate to="/app" replace />} />
              <Route path="/app" element={<AppShell />}>
                <Route index element={<Sanctuary />} />
                <Route path="hill" element={<Navigate to="/app" replace />} />
                <Route path="today" element={<Navigate to="/app" replace />} />
                <Route path="cards" element={<Cards />} />
                <Route path="cards/:topic" element={<Cards />} />
                <Route path="cards/:topic/:sub" element={<Cards />} />
                <Route path="review" element={<Review />} />
                <Route path="coach" element={<Coach />} />
                <Route path="mock" element={<Mock />} />
                <Route path="defend" element={<Defend />} />
                <Route path="defend/:topic" element={<Defend />} />
                <Route path="coach/:drill/:id" element={<Coach />} />
                <Route path="symposium" element={<Symposium />} />
                {/* Reflect became the Symposium; old links still land there. */}
                <Route path="reflect" element={<Navigate to="/app/symposium" replace />} />
                <Route path="debate" element={<Debate />} />
                <Route path="council" element={<Navigate to="/app" replace />} />
                <Route path="hall" element={<Hall />} />
                {/* The Library became the Hall of Minds. */}
                <Route path="archive" element={<Navigate to="/app/hall" replace />} />
                <Route path="experiments" element={<Navigate to="/app" replace />} />
                <Route path="course" element={<Course />} />
                <Route path="course/:topic" element={<Course />} />
                <Route path="academy" element={<Academy />} />
                <Route path="academy/quiz/:topic" element={<Academy />} />
                <Route path="academy/:qid" element={<Academy />} />
                <Route path="journey" element={<Navigate to="/app/hall" replace />} />
                <Route path="journey/:id" element={<Navigate to="/app/hall" replace />} />
                <Route path="experiments/:id" element={<Navigate to="/app" replace />} />
                {/* The Oracle became the Thought Experiments. */}
                <Route path="oracle" element={<Navigate to="/app/cards" replace />} />
                {/* Training became the Oracle. */}
                <Route path="train" element={<Navigate to="/app/cards" replace />} />
                <Route path="landscape" element={<Navigate to="/app/profile" replace />} />
                {/* My Thinking became Your Landscape. */}
                <Route path="mythinking" element={<Navigate to="/app/profile" replace />} />
                {/* Old bookmarks/back-forward history to the pre-restructure
                    Journal route still land somewhere real. */}
                <Route path="journal" element={<Navigate to="/app/profile" replace />} />
                <Route path="profile" element={<Profile />} />
                <Route path="settings" element={<Settings />} />
              </Route>
            </Routes>
            </Suspense>
          </ReflectProvider>
        </DebateProvider>
      </PreferencesProvider>
    </BrowserRouter>
  )
}

export default App
