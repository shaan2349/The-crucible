import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { wakeServer } from './lib/api'
import { ACCOUNTS_ENABLED } from './lib/session'

async function boot() {
  // the iPhone and Android apps restore any backed-up progress before anything reads it
  const native = import.meta.env.VITE_NATIVE ? await import('./native') : null
  if (native) await native.startNative()

  wakeServer()
  // Restore a saved sign-in and sync, without holding up the first paint.
  if (ACCOUNTS_ENABLED) setTimeout(() => void import('./lib/account').then((m) => m.start()), 0)

  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
  native?.nativeReady()
}

void boot()
