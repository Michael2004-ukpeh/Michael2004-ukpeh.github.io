import type { ProjectItem } from '../../lib/types'

export default function Projects({ items }: { items: ProjectItem[] }) {
  return (
    <section id="projects" className="pt-[4.5rem] pb-4 border-t border-[var(--rule)]">
      <h2 className="sh">Projects</h2>
      <div>
        {items.map(p => (
          <div key={p.id} className="py-5 border-b border-[var(--rule)] last:border-b-0">
            <h3 className="font-semibold text-[.95rem] text-[var(--ink)] mb-1">{p.title}</h3>
            <p className="text-[.9rem] text-[var(--ink2)] leading-[1.7] mb-2">{p.description}</p>
            {p.link && (
              <a href={p.link.url} target="_blank" rel="noopener noreferrer"
                 className="text-[.85rem] text-[var(--ink)] no-underline"
                 style={{ borderBottom: '0.0625rem solid var(--ink)' }}>
                {p.link.label} ↗
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
