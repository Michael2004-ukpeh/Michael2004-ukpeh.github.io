import { useMode } from '../../lib/ModeContext'
import type { NewsItem } from '../../lib/types'

export default function News({ items }: { items: NewsItem[] }) {
  const { mode } = useMode()
  const visible = items.filter(n => mode === 'industry' ? !n.acadOnly : true)
  if (!visible.length) return null

  return (
    <section id="news" className="pt-[52px] pb-3.5 border-t border-[var(--rule)]">
      <p className="sec-n">08 / news</p>
      <h2 className="sh">News</h2>
      {visible.map((n, i) => (
        <div key={i} className="grid gap-3.5 items-start py-2.5 border-b border-[var(--rule)] last:border-b-0"
             style={{ gridTemplateColumns: '62px 1fr' }}>
          <span className="text-[.57rem] text-[var(--ink3)] leading-relaxed pt-0.5 tabular-nums">{n.date}</span>
          <p className="text-[.74rem] text-[var(--ink2)] leading-[1.7]"
             dangerouslySetInnerHTML={{ __html: n.text }} />
        </div>
      ))}
    </section>
  )
}
