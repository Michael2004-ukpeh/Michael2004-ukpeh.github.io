import type { ResearchItem } from '../../lib/types'

export default function Research({ items }: { items: ResearchItem[] }) {
  return (
    <section id="research" className="pt-[52px] pb-3.5 border-t border-[var(--rule)]">
      <p className="sec-n">03 / research</p>
      <h2 className="sh">Research</h2>
      {items.map(p => (
        <div key={p.id} className="grid gap-3 items-start py-3.5 border-b border-[var(--rule)] last:border-b-0"
             style={{ gridTemplateColumns: '1fr 54px' }}>
          <div>
            <div className="flex items-center gap-1.5 flex-wrap mb-1">
              <span className="text-[.54rem] tracking-wide uppercase text-[var(--ink3)]">{p.venue}</span>
              <span className={[
                'text-[.52rem] tracking-wide uppercase px-1.5 py-0.5 rounded-sm border',
                p.status === 'published'
                  ? 'bg-[rgba(26,122,94,.1)] text-[var(--hi2)] border-[rgba(26,122,94,.2)]'
                  : 'bg-[rgba(29,111,164,.07)] text-[var(--hi)] border-[rgba(29,111,164,.2)]',
              ].join(' ')}>
                {p.status === 'published' ? 'Published' : 'In prep.'}
              </span>
            </div>
            <p className="font-serif font-normal leading-[1.38] mb-1 text-[var(--ink)] text-[.86rem]">{p.title}</p>
            <p className="text-[.63rem] text-[var(--ink3)] leading-relaxed">
              {p.authors.map((a, i) => (
                <span key={i}>
                  {i > 0 && ' · '}
                  {a === 'Michael Ukpeh'
                    ? <strong className="text-[var(--ink2)] font-normal">{a}</strong>
                    : a}
                </span>
              ))}
            </p>
          </div>
          {p.doi
            ? <a href={p.doi} target="_blank" rel="noopener noreferrer"
                 className="text-[.6rem] text-[var(--hi)] no-underline text-right pt-3.5 block hover:underline">DOI →</a>
            : <span className="text-[.58rem] text-[var(--ink3)] pt-3.5 block text-right">Soon</span>}
        </div>
      ))}
    </section>
  )
}
