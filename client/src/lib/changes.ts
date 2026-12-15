import { SYNCED, type Snapshot } from './merge'

/**
 * A record of when each piece of synced progress last changed on this
 * device, so two devices' copies can be merged fairly, and a hook the
 * account module uses to save changes to the account soon after they happen.
 */
const META_KEY = 'crucible:syncMeta'
let onChange: (() => void) | null = null

function readMeta(): Record<string, number> {
  try {
    return JSON.parse(localStorage.getItem(META_KEY) ?? '{}') as Record<string, number>
  } catch {
    return {}
  }
}

/** Called by storage.ts whenever it writes a key. */
export function touched(key: string) {
  if (!(key in SYNCED)) return
  try {
    const meta = readMeta()
    meta[key] = Date.now()
    localStorage.setItem(META_KEY, JSON.stringify(meta))
  } catch {
    // storage unavailable: nothing to sync either
  }
  onChange?.()
}

export function setChangeListener(l: (() => void) | null) {
  onChange = l
}

/** This device's synced progress as one snapshot. */
export function localSnapshot(): Snapshot {
  const values: Record<string, unknown> = {}
  for (const key of Object.keys(SYNCED)) {
    try {
      const raw = localStorage.getItem(key)
      if (raw !== null) values[key] = JSON.parse(raw)
      else if (SYNCED[key] === 'latest' && readMeta()[key]) values[key] = null // deleted here
    } catch {
      // a corrupt value is skipped rather than synced
    }
  }
  return { values, meta: readMeta() }
}

/** Write a merged snapshot back to this device. Returns true if anything changed. */
export function applySnapshot(s: Snapshot): boolean {
  let changed = false
  try {
    for (const [key, v] of Object.entries(s.values)) {
      if (v === null) {
        if (localStorage.getItem(key) !== null) {
          localStorage.removeItem(key)
          changed = true
        }
        continue
      }
      const next = JSON.stringify(v)
      if (localStorage.getItem(key) !== next) {
        localStorage.setItem(key, next)
        changed = true
      }
    }
    localStorage.setItem(META_KEY, JSON.stringify(s.meta))
  } catch {
    // storage full: keep what we have
  }
  return changed
}

export const SYNC_META_KEY = META_KEY
