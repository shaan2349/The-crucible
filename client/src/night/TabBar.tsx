import { Link, useLocation } from 'react-router-dom'
import { BarChart3, BookOpen, Layers, Mountain, PenLine } from 'lucide-react'
import type { ComponentType } from 'react'
import { NIGHT as C, NIGHT_FONT as F } from './theme'

type Tab = { to: string; label: string; Icon: ComponentType<{ className?: string }>; match: RegExp }

/** The five places a student needs, in the order they revise: read, remember, practise, check. */
const TABS: Tab[] = [
  { to: '/app', label: 'Hill', Icon: Mountain, match: /^\/app\/?$/ },
  { to: '/app/course', label: 'Notes', Icon: BookOpen, match: /^\/app\/course/ },
  { to: '/app/cards', label: 'Flashcards', Icon: Layers, match: /^\/app\/(cards|review)/ },
  { to: '/app/coach', label: 'Practice', Icon: PenLine, match: /^\/app\/(coach|academy|mock|defend)/ },
  { to: '/app/profile', label: 'Progress', Icon: BarChart3, match: /^\/app\/(profile|settings)/ },
]

/** The same bar at the foot of every main page, so any part of the app is one tap from any other. */
export function TabBar() {
  const { pathname } = useLocation()
  return (
    <nav
      aria-label="Main"
      className="relative z-[3] flex shrink-0 border-t"
      style={{ borderColor: C.line, background: 'rgba(11,13,17,.96)', paddingBottom: 'env(safe-area-inset-bottom)', fontFamily: F.ui }}
    >
      {TABS.map(({ to, label, Icon, match }) => {
        const on = match.test(pathname)
        return (
          <Link
            key={to}
            to={to}
            aria-current={on ? 'page' : undefined}
            className="night-btn flex min-h-[56px] flex-1 flex-col items-center justify-center gap-1 no-underline"
            style={{ color: on ? C.gold : C.muted, fontSize: 11, fontWeight: on ? 600 : 500 }}
          >
            <Icon className="h-5 w-5" />
            {label}
          </Link>
        )
      })}
    </nav>
  )
}
