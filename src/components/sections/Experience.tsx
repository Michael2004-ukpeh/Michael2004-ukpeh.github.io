import { useMode } from '../../lib/ModeContext'
import type { ExperienceItem } from '../../lib/types'

export default function Experience({ items }: { items: ExperienceItem[] }) {
  const { mode } = useMode()
  return (
    <section id="experience" className="pt-[64px] pb-4 border-t border-[var(--rule)]">
      <p className="sec-n">04 / experience</p>
      <h2 className="sh">Experience</h2>
      {items.map(e => (
        <div key={e.id} className="py-6 border-b border-[var(--rule)] last:border-b-0">
          <div className="flex justify-between items-baseline gap-2 mb-1 flex-wrap">
            <span className="font-serif font-normal text-[var(--ink)] text-[1.05rem]">{e.company}</span>
            <span className="text-[.68rem] text-[var(--ink3)] font-mono">{e.period}</span>
          </div>
          <p className="text-[.68rem] text-[var(--hi)] tracking-wide uppercase mb-2.5">
            {e.role}{e.location ? ` · ${e.location}` : ''}
          </p>
          <ul className="list-none p-0 m-0">
            {e.bullets[mode].map((b, i) => (
              <li key={i} className="text-[.84rem] text-[var(--ink2)] leading-[1.75] py-0.5
                                     before:content-['—_'] before:text-[var(--ink3)]">{b}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}
