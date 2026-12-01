import type { ProjectItem } from '../../lib/types'

function Bars({ seed }: { seed: number }) {
  const heights = [40, 68, 96, 52, 80, 60, 100].map((h, i) => ((h + seed * 17 + i * 11) % 80) + 20)
  return (
    <div className="flex items-end gap-0.5" style={{ height: 32 }}>
      {heights.map((h, i) => (
        <div key={i} className="w-1.5 rounded-sm opacity-40" style={{ height: `${h}%`, background: 'var(--hi)' }} />
      ))}
    </div>
  )
}

export default function Projects({ items }: { items: ProjectItem[] }) {
  return (
    <section id="projects" className="pt-[64px] pb-4 border-t border-[var(--rule)]">
      <p className="sec-n">05 / projects</p>
      <h2 className="sh">Projects</h2>
      {items.map((p, idx) => (
        <div key={p.id} className="grid gap-5 items-start py-5 border-b border-[var(--rule)] last:border-b-0"
             style={{ gridTemplateColumns: '140px 1fr' }}>
          <div className="bg-[var(--bg3)] border border-[var(--rule)] flex items-end justify-center pb-2"
               style={{ aspectRatio: '16/10' }}>
            <Bars seed={idx} />
          </div>
          <div>
            <span className={[
              'inline-block text-[.6rem] tracking-wide uppercase px-1.5 py-0.5 mb-1.5 rounded-sm',
              p.status === 'wip'
                ? 'text-[var(--ink3)] border border-[var(--rule)] bg-[var(--bg2)]'
                : 'text-[var(--hi)] border border-[rgba(126,184,212,.3)] bg-[rgba(126,184,212,.08)]',
            ].join(' ')}>
              {p.status === 'wip' ? 'In Progress' : 'Archived'}
            </span>
            <h3 className="font-serif font-normal leading-tight mb-1.5 text-[var(--ink)] text-[1rem]">{p.title}</h3>
            <p className="text-[.82rem] text-[var(--ink2)] leading-[1.75] mb-2">{p.description}</p>
            <div className="flex flex-wrap gap-1 mb-2">
              {p.stack.map(s => (
                <span key={s} className="text-[.62rem] px-1.5 py-0.5 border border-[var(--rule)] text-[var(--ink3)] bg-[var(--bg2)]">{s}</span>
              ))}
            </div>
            {p.link && (
              <a href={p.link.url} target="_blank" rel="noopener noreferrer"
                 className="text-[.68rem] text-[var(--hi)] no-underline before:content-['→_'] hover:underline">
                {p.link.label}
              </a>
            )}
          </div>
        </div>
      ))}
    </section>
  )
}
