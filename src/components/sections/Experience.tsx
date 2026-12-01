import { useMode } from '../../lib/ModeContext'
import type { ExperienceItem } from '../../lib/types'

export default function Experience({ items }: { items: ExperienceItem[] }) {
  const { mode } = useMode()
  return (
    <section id="experience" className="pt-[4.5rem] pb-4 border-t border-[var(--rule)]">
      <h2 className="sh">Work</h2>
      <div>
        {items.map(e => (
          <div key={e.id} className="py-5 border-b border-[var(--rule)] last:border-b-0">
            {/* Role · Company ··· Date */}
            <div className="flex items-baseline gap-2 mb-1.5 min-w-0">
              <span className="font-semibold text-[.95rem] text-[var(--ink)] shrink-0">
                {e.role}, {e.company}
              </span>
              <span className="flex-1 border-b border-dotted border-[var(--rule)] mx-1 mb-[0.1875rem] min-w-[1rem]" />
              <span className="text-[.82rem] text-[var(--ink3)] font-mono shrink-0 tabular-nums">{e.period}</span>
            </div>
            {/* One-line summary — first bullet */}
            <p className="text-[.9rem] text-[var(--ink2)] leading-[1.7]">
              {e.bullets[mode][0]}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
