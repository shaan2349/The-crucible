import { App } from '@capacitor/app'
import { Preferences } from '@capacitor/preferences'
import { SplashScreen } from '@capacitor/splash-screen'
import { StatusBar, Style } from '@capacitor/status-bar'

/**
 * Only in the iPhone and Android apps (VITE_NATIVE builds).
 *
 * iOS may clear a web view's storage when the phone runs short of space, so
 * everything the app saves is also backed up to the app's own storage and put
 * back if it ever goes missing. A marker tells "storage was wiped" apart from
 * "the student chose Delete all data", which must not come back.
 */
const BACKUP = 'crucible:backup'
const MARKER = 'crucible:present'

function current(): string {
  const all: Record<string, string> = {}
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)
    if (k && k.startsWith('crucible:') && k !== MARKER) all[k] = localStorage.getItem(k) ?? ''
  }
  return JSON.stringify(all)
}

let last = ''
async function backup() {
  try {
    // storage wiped while the app was open: keep the last good backup
    if (!localStorage.getItem(MARKER)) return
    const now = current()
    if (now === last) return
    await Preferences.set({ key: BACKUP, value: now })
    last = now
  } catch {
    // try again next time
  }
}

async function restoreIfWiped() {
  try {
    if (localStorage.getItem(MARKER)) return
    const { value } = await Preferences.get({ key: BACKUP })
    if (value) for (const [k, v] of Object.entries(JSON.parse(value) as Record<string, string>)) localStorage.setItem(k, v)
  } catch {
    // nothing to restore
  } finally {
    try {
      localStorage.setItem(MARKER, '1')
    } catch {
      /* storage blocked */
    }
  }
}

/** Runs before the first screen is drawn. */
export async function startNative() {
  await restoreIfWiped()
  last = current()
  // the app opens straight onto the hill
  if (location.pathname === '/' || location.pathname === '/index.html') history.replaceState(null, '', '/app')

  StatusBar.setStyle({ style: Style.Dark }).catch(() => {})
  setInterval(() => void backup(), 15_000)
  document.addEventListener('visibilitychange', () => document.visibilityState === 'hidden' && void backup())
  App.addListener('pause', () => void backup()).catch(() => {})
  // Android's back button goes back a page, and leaves the app from the hill
  App.addListener('backButton', ({ canGoBack }) => (canGoBack && location.pathname !== '/app' ? history.back() : void App.exitApp())).catch(() => {})
}

export function nativeReady() {
  SplashScreen.hide({ fadeOutDuration: 200 }).catch(() => {})
}
