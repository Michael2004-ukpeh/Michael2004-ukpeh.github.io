import type { WritingItem } from '../../lib/types'

export default function Writings({ items }: { items: WritingItem[] }) {
  return (
    <section id="writings" className="pt-[64px] pb-4 border-t border-[var(--rule)]">
      <p className="sec-n">06 / writings</p>
      <h2 className="sh">Writings</h2>
      {items.map(w => (
        <div key={w.id} className="grid gap-4 items-start py-5 border-b border-[var(--rule)] last:border-b-0"
             style={{ gridTemplateColumns: '76px 1fr' }}>
          <span className="text-[.65rem] text-[var(--ink3)] leading-relaxed pt-0.5">{w.date}</span>
          <div>
            <span className={[
              'inline-block text-[.6rem] tracking-wide uppercase px-1.5 py-0.5 border border-[var(--rule)] text-[var(--ink3)] mb-1.5 bg-[var(--bg2)]',
              w.tagStyle === 'ml'  ? '!border-[rgba(126,184,212,.35)] !text-[var(--hi)] !bg-[rgba(126,184,212,.08)]' : '',
              w.tagStyle === 'sys' ? '!border-[rgba(107,191,160,.3)] !text-[var(--hi2)] !bg-[rgba(107,191,160,.08)]' : '',
            ].filter(Boolean).join(' ')}>
              {w.tag}
            </span>
            <h3 className="font-serif font-normal leading-[1.3] text-[var(--ink)] mb-1.5 text-[1rem]">{w.title}</h3>
            <p className="text-[.82rem] text-[var(--ink2)] leading-[1.75] mb-2">{w.excerpt}</p>
            <a href={w.url} className="text-[.7rem] text-[var(--hi)] no-underline before:content-['→_']">Read more</a>
          </div>
        </div>
      ))}
    </section>
  )
}
