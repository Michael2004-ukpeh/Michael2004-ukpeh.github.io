import type { WritingItem } from '../../lib/types'

export default function Writings({ items }: { items: WritingItem[] }) {
  return (
    <section id="writings" className="pt-[52px] pb-3.5 border-t border-[var(--rule)]">
      <p className="sec-n">06 / writings</p>
      <h2 className="sh">Writings</h2>
      {items.map(w => (
        <div key={w.id} className="grid gap-3.5 items-start py-3.5 border-b border-[var(--rule)] last:border-b-0"
             style={{ gridTemplateColumns: '62px 1fr' }}>
          <span className="text-[.57rem] text-[var(--ink3)] leading-relaxed pt-0.5">{w.date}</span>
          <div>
            <span className={[
              'inline-block text-[.52rem] tracking-wide uppercase px-1.5 py-0.5 border border-[var(--rule)] text-[var(--ink3)] mb-1 bg-[var(--bg2)]',
              w.tagStyle === 'ml'  ? '!border-[rgba(29,111,164,.4)] !text-[var(--hi)] !bg-[rgba(29,111,164,.07)]' : '',
              w.tagStyle === 'sys' ? '!border-[rgba(26,122,94,.35)] !text-[var(--hi2)] !bg-[rgba(26,122,94,.06)]' : '',
            ].filter(Boolean).join(' ')}>
              {w.tag}
            </span>
            <h3 className="font-serif font-normal leading-[1.3] text-[var(--ink)] mb-1 text-[.88rem]">{w.title}</h3>
            <p className="text-[.7rem] text-[var(--ink2)] leading-[1.7] mb-1">{w.excerpt}</p>
            <a href={w.url} className="text-[.6rem] text-[var(--hi)] no-underline before:content-['→_']">Read more</a>
          </div>
        </div>
      ))}
    </section>
  )
}
