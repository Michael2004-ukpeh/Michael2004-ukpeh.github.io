import type { ResearchItem } from '../../lib/types'

export default function Research({ items }: { items: ResearchItem[] }) {
  return (
    <section id="research" className="pt-[64px] pb-4 border-t border-[var(--rule)]">
      <p className="sec-n">03 / research</p>
      <h2 className="sh">Research</h2>
      {items.map(p => (
        <div key={p.id} className="grid gap-4 items-start py-5 border-b border-[var(--rule)] last:border-b-0"
             style={{ gridTemplateColumns: '1fr 64px' }}>
          <div>
            <div className="flex items-center gap-2 flex-wrap mb-1.5">
              <span className="text-[.62rem] tracking-wide uppercase text-[var(--ink3)]">{p.venue}</span>
              <span className={[
                'text-[.58rem] tracking-wide uppercase px-1.5 py-0.5 rounded-sm border',
                p.status === 'published'
                  ? 'bg-[rgba(107,191,160,.1)] text-[var(--hi2)] border-[rgba(107,191,160,.25)]'
                  : 'bg-[rgba(126,184,212,.08)] text-[var(--hi)] border-[rgba(126,184,212,.25)]',
              ].join(' ')}>
                {p.status === 'published' ? 'Published' : 'In prep.'}
              </span>
            </div>
            <p className="font-serif font-normal leading-[1.4] mb-2 text-[var(--ink)] text-[1rem]">{p.title}</p>
            <p className="text-[.72rem] text-[var(--ink3)] leading-relaxed">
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
                 className="text-[.68rem] text-[var(--hi)] no-underline text-right pt-4 block hover:underline">DOI →</a>
            : <span className="text-[.65rem] text-[var(--ink3)] pt-4 block text-right">Soon</span>}
        </div>
      ))}
    </section>
  )
}
