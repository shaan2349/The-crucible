/**
 * How two copies of a student's progress (this device and their account)
 * become one. Nothing done on either device should be lost, so collections
 * are combined; single settings go to whichever copy changed them last.
 */

/** The progress that follows a student between devices, and how each piece merges. */
export const SYNCED: Record<string, 'cards' | 'union' | 'records' | 'maxPerKey' | 'best' | 'latest'> = {
  'crucible:cards': 'cards',
  'crucible:cardLog': 'maxPerKey',
  'crucible:notesRead': 'union',
  'crucible:academy': 'records',
  'crucible:coach': 'records',
  'crucible:mockResults': 'records',
  'crucible:defences': 'records',
  'crucible:quizzes': 'best',
  'crucible:studyTopics': 'latest',
  'crucible:year': 'latest',
  'crucible:preferences': 'latest',
  'crucible:academyDrafts': 'latest',
  'crucible:coachDrafts': 'latest',
  'crucible:mock': 'latest',
}

/** How many records each list keeps, matching the limits storage.ts applies. */
const KEEP: Record<string, number> = { 'crucible:academy': 200, 'crucible:coach': 300, 'crucible:mockResults': 50, 'crucible:defences': 100 }

export interface Snapshot {
  values: Record<string, unknown>
  /** when each value last changed on the device that wrote it (ms) */
  meta: Record<string, number>
}

type Card = { box: number; due: string; seen?: number; lapses?: number }
const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v)

function mergeValue(key: string, a: unknown, b: unknown, aAt: number, bAt: number): unknown {
  const how = SYNCED[key]
  // a single value (null meaning deleted): whichever copy changed it last
  if (how === 'latest') return bAt > aAt ? b : a === undefined ? b : a
  if (a === undefined || a === null) return b
  if (b === undefined || b === null) return a
  if (how === 'cards' && isObj(a) && isObj(b)) {
    const out: Record<string, unknown> = { ...a }
    for (const [id, cb] of Object.entries(b) as [string, Card][]) {
      const ca = out[id] as Card | undefined
      // the copy that has been reviewed more is the more up-to-date one
      if (!ca || (cb.seen ?? 0) > (ca.seen ?? 0) || ((cb.seen ?? 0) === (ca.seen ?? 0) && cb.due > ca.due)) out[id] = cb
    }
    return out
  }
  if (how === 'maxPerKey' && isObj(a) && isObj(b)) {
    const out: Record<string, number> = { ...(a as Record<string, number>) }
    for (const [k, n] of Object.entries(b as Record<string, number>)) out[k] = Math.max(out[k] ?? 0, n)
    return out
  }
  if (how === 'best' && isObj(a) && isObj(b)) {
    const out: Record<string, { best: number; of: number }> = { ...(a as Record<string, { best: number; of: number }>) }
    for (const [k, v] of Object.entries(b as Record<string, { best: number; of: number }>)) {
      const o = out[k]
      if (!o || v.best / (v.of || 1) > o.best / (o.of || 1)) out[k] = v
    }
    return out
  }
  if (how === 'union' && Array.isArray(a) && Array.isArray(b)) return [...new Set([...a, ...b])]
  if (how === 'records' && Array.isArray(a) && Array.isArray(b)) {
    const seen = new Set<string>()
    const all = [...a, ...b].filter((r) => {
      const k = JSON.stringify(r)
      if (seen.has(k)) return false
      seen.add(k)
      return true
    })
    all.sort((x, y) => (Number((x as { at?: number })?.at) || 0) - (Number((y as { at?: number })?.at) || 0))
    return all.slice(-(KEEP[key] ?? 500))
  }
  // a single value: whichever copy changed it last
  return bAt > aAt ? b : a
}

/** One snapshot from two: everything from both, nothing lost. */
export function mergeSnapshots(local: Snapshot, remote: Snapshot): Snapshot {
  const values: Record<string, unknown> = {}
  const meta: Record<string, number> = {}
  for (const key of Object.keys(SYNCED)) {
    const lAt = local.meta[key] ?? 0
    const rAt = remote.meta[key] ?? 0
    const v = mergeValue(key, local.values[key], remote.values[key], lAt, rAt)
    if (v !== undefined && (v !== null || SYNCED[key] === 'latest')) values[key] = v
    const at = Math.max(lAt, rAt)
    if (at) meta[key] = at
  }
  return { values, meta }
}

export function sameValues(a: Snapshot, b: Snapshot): boolean {
  return JSON.stringify(a.values) === JSON.stringify(b.values)
}
