import { PAPERS, TOPICS } from '../data/syllabus'
import { NIGHT as C, NIGHT_FONT as F } from './theme'

/** Tick the topics you have covered in class, grouped by paper. */
export function TopicPicker({ year, chosen, onChange }: { year: 12 | 13; chosen: string[]; onChange: (ids: string[]) => void }) {
  const visible = TOPICS.filter((t) => t.year <= year)
  const toggle = (id: string) => onChange(chosen.includes(id) ? chosen.filter((c) => c !== id) : [...chosen, id])
  const allOn = visible.every((t) => chosen.includes(t.id))
  return (
    <div className="flex flex-col gap-4">
      <button
        type="button"
        onClick={() => onChange(allOn ? [] : visible.map((t) => t.id))}
        className="night-btn self-start rounded-full border px-3 py-1.5"
        style={{ borderColor: C.line, color: C.body, fontSize: 13.5 }}
      >
        {allOn ? 'Clear all' : `Choose all ${visible.length}`}
      </button>
      {PAPERS.map((paper) => (
        <fieldset key={paper.id} className="m-0 flex flex-col gap-1.5 border-0 p-0">
          <legend className="mb-1.5 p-0" style={{ fontFamily: F.inscr, fontSize: 10.5, fontWeight: 600, letterSpacing: '.22em', color: C.gilt }}>
            {paper.title.toUpperCase()}
          </legend>
          {visible
            .filter((t) => t.paper === paper.id)
            .map((t) => {
              const on = chosen.includes(t.id)
              return (
                <label key={t.id} className="night-btn flex min-h-[44px] cursor-pointer items-center gap-3 rounded border px-3" style={{ borderColor: on ? C.lineStrong : C.line, background: on ? 'rgba(194,161,94,.1)' : 'transparent' }}>
                  <input type="checkbox" checked={on} onChange={() => toggle(t.id)} style={{ accentColor: C.gilt, width: 18, height: 18 }} />
                  <span style={{ color: on ? C.ivory : C.body, fontSize: 15 }}>{t.title}</span>
                  {t.year === 13 && year === 13 && <span style={{ marginLeft: 'auto', color: C.muted, fontSize: 12 }}>Y13</span>}
                </label>
              )
            })}
        </fieldset>
      ))}
    </div>
  )
}
