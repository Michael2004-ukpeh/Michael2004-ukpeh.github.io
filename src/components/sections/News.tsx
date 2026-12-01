import { useMode } from '../../lib/ModeContext'
import type { NewsItem } from '../../lib/types'

export default function News({ items }: { items: NewsItem[] }) {
  const { mode } = useMode()
  const visible = items.filter(n => mode === 'industry' ? !n.acadOnly : true)
  if (!visible.length) return null

  return (
    <section id="news" className="pt-12 pb-4 border-t border-[var(--rule)]">
      <h2 className="sh">News</h2>
      <div>
        {visible.map((n, i) => (
          <div key={i} className="grid gap-3 mb-4"
               style={{ gridTemplateColumns: '6.25rem 1fr', alignItems: 'start' }}>
            <span className="text-[.82rem] font-bold" style={{ color: 'var(--ink)', paddingTop: '0.0625rem' }}>
              {n.date}:
            </span>
            <p className="text-[.88rem] leading-[1.75] m-0" style={{ color: 'var(--ink2)' }}
               dangerouslySetInnerHTML={{ __html: n.text }} />
          </div>
        ))}
      </div>
    </section>
  )
}
