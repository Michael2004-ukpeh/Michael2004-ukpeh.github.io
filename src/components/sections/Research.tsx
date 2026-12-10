import type { ResearchItem } from '../../lib/types'

export default function Research({ items }: { items: ResearchItem[] }) {
  return (
    <section id="research" className="pt-10 pb-4 border-t border-[var(--rule)]">
      <h2 className="sh">Research</h2>
      {items.map(p => (
        <div key={p.id} className="grid gap-4 items-start py-5 border-b border-[var(--rule)] last:border-b-0"
             style={{ gridTemplateColumns: '1fr 4rem' }}>
          <div>
            <div className="flex items-center gap-2 flex-wrap mb-1.5">
              <span className="text-[.62rem] tracking-wide uppercase text-[var(--ink3)]">{p.venue}</span>
              {p.status === 'published' && (
                <span className="text-[.58rem] tracking-wide uppercase px-1.5 py-0.5 rounded-sm border bg-[rgba(107,191,160,.1)] text-[var(--hi2)] border-[rgba(107,191,160,.25)]">
                  Published
                </span>
              )}
            </div>
            <p className="font-serif font-normal leading-[1.4] mb-2 text-[var(--ink)] text-[1rem]">{p.title}</p>
            <p className="text-[.72rem] text-[var(--ink3)] leading-relaxed">
              {p.authors.map((a, i) => (
                <span key={i}>
                  {i > 0 && (a === 'et al.' ? ' ' : ' · ')}
                  {/^Michael( D\.)? Ukpeh$/.test(a)
                    ? <strong className="text-[var(--ink2)] font-normal">{a}</strong>
                    : a}
                </span>
              ))}
            </p>
          </div>
          {p.doi
            ? <a href={p.doi} target="_blank" rel="noopener noreferrer"
                 className="text-[.68rem] text-[var(--hi)] no-underline text-right pt-4 block hover:underline">DOI →</a>
            : null}
        </div>
      ))}
    </section>
  )
}
