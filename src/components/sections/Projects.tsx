import type { ProjectItem } from '../../lib/types'

function Bars({ seed }: { seed: number }) {
  const heights = [40, 68, 96, 52, 80, 60, 100].map((h, i) => ((h + seed * 17 + i * 11) % 80) + 20)
  return (
    <div className="flex items-end gap-0.5" style={{ height: 26 }}>
      {heights.map((h, i) => (
        <div key={i} className="w-1 rounded-sm opacity-50" style={{ height: `${h}%`, background: '#1D6FA4' }} />
      ))}
    </div>
  )
}

export default function Projects({ items }: { items: ProjectItem[] }) {
  return (
    <section id="projects" className="pt-[52px] pb-3.5 border-t border-[var(--rule)]">
      <p className="sec-n">05 / projects</p>
      <h2 className="sh">Projects</h2>
      {items.map((p, idx) => (
        <div key={p.id} className="grid gap-4 items-start py-4 border-b border-[var(--rule)] last:border-b-0"
             style={{ gridTemplateColumns: '116px 1fr' }}>
          <div className="bg-[var(--bg3)] border border-[var(--rule)] flex items-end justify-center pb-1.5"
               style={{ aspectRatio: '16/10' }}>
            <Bars seed={idx} />
          </div>
          <div>
            <span className={[
              'inline-block text-[.52rem] tracking-wide uppercase px-1.5 py-0.5 mb-1 rounded-sm',
              p.status === 'wip'
                ? 'text-[var(--ink3)] border border-[var(--rule)] bg-[var(--bg2)]'
                : 'text-[var(--hi)] border border-[rgba(29,111,164,.3)] bg-[rgba(29,111,164,.07)]',
            ].join(' ')}>
              {p.status === 'wip' ? 'In Progress' : 'Archived'}
            </span>
            <h3 className="font-serif font-normal leading-tight mb-1 text-[var(--ink)] text-[.88rem]">{p.title}</h3>
            <p className="text-[.71rem] text-[var(--ink2)] leading-[1.7] mb-1">{p.description}</p>
            <div className="flex flex-wrap gap-0.5 mb-1">
              {p.stack.map(s => (
                <span key={s} className="text-[.55rem] px-1.5 py-0.5 border border-[var(--rule)] text-[var(--ink3)] bg-[var(--bg2)]">{s}</span>
              ))}
            </div>
            {p.link && (
              <a href={p.link.url} target="_blank" rel="noopener noreferrer"
                 className="text-[.6rem] text-[var(--hi)] no-underline before:content-['→_'] hover:underline">
                {p.link.label}
              </a>
            )}
          </div>
        </div>
      ))}
    </section>
  )
}
