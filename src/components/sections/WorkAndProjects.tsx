import { useMode } from '../../lib/ModeContext'
import type { ExperienceItem, ProjectItem } from '../../lib/types'

export default function WorkAndProjects({
  experience, projects
}: { experience: ExperienceItem[]; projects: ProjectItem[] }) {
  const { mode } = useMode()

  return (
    <section id="experience" className="pt-12 pb-4 border-t border-[var(--rule)]">
      <div className="grid gap-10" style={{ gridTemplateColumns: '1fr 1fr' }}>

        {/* Work column */}
        <div>
          <h2 className="sh" id="work">Work Experience</h2>
          {experience.map(e => (
            <div key={e.id} className="mb-7">
              <div className="font-bold text-[.95rem] leading-tight mb-0.5">{e.company}</div>
              <div className="text-[.82rem] text-[var(--ink3)]">
                {e.role} &nbsp;&nbsp; {e.period}
              </div>
            </div>
          ))}
        </div>

        {/* Projects column */}
        <div>
          <h2 className="sh" id="projects">Projects</h2>
          {projects.map(p => (
            <div key={p.id} className="mb-7">
              <div className="font-bold text-[.95rem] leading-tight mb-0.5">{p.title}</div>
              <div className="text-[.82rem] text-[var(--ink2)] leading-[1.6] mb-1">{p.description}</div>
              {p.link && (
                <a href={p.link.url} target="_blank" rel="noopener noreferrer"
                   className="text-[.78rem] no-underline"
                   style={{ color: 'var(--ink)', borderBottom: '0.0625rem solid var(--ink)' }}>
                  {p.link.label} ↗
                </a>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
