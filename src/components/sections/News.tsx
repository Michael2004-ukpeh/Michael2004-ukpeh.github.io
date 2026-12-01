import { useMode } from '../../lib/ModeContext'
import type { NewsItem } from '../../lib/types'

export default function News({ items }: { items: NewsItem[] }) {
  const { mode } = useMode()
  const visible = items.filter(n => mode === 'industry' ? !n.acadOnly : true)
  if (!visible.length) return null

  return (
    <section id="news" className="pt-[64px] pb-4 border-t border-[var(--rule)]">
      <p className="sec-n">08 / news</p>
      <h2 className="sh">News</h2>
      {visible.map((n, i) => (
        <div key={i} className="grid gap-4 items-start py-3.5 border-b border-[var(--rule)] last:border-b-0"
             style={{ gridTemplateColumns: '76px 1fr' }}>
          <span className="text-[.65rem] text-[var(--ink3)] leading-relaxed pt-0.5 tabular-nums">{n.date}</span>
          <p className="text-[.84rem] text-[var(--ink2)] leading-[1.75]"
             dangerouslySetInnerHTML={{ __html: n.text }} />
        </div>
      ))}
    </section>
  )
}
