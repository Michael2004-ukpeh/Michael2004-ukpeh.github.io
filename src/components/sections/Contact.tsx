import { useMode } from '../../lib/ModeContext'

const LINKS = [
  { label: 'Email',    href: 'mailto:marcelukpeh@gmail.com',          display: 'marcelukpeh@gmail.com' },
  { label: 'GitHub',   href: 'https://github.com/Michael2004-ukpeh',  display: 'github.com/Michael2004-ukpeh' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/michael-ukpeh-a732341a6',  display: 'linkedin.com/in/michael-ukpeh' },
  { label: 'CV',       href: '/Michael_Ukpeh_CV.pdf',                 display: 'Download CV (PDF)' },
]

export default function Contact() {
  const { mode } = useMode()
  const headline = mode === 'academia'
    ? 'Open to research collaboration, interesting problems, and conversations about systems and inference.'
    : 'Open to senior engineering roles, founding-team opportunities, and interesting contracts.'

  return (
    <section id="contact" className="pt-[64px] pb-4 border-t border-[var(--rule)]">
      <p className="sec-n">09 / contact</p>
      <h2 className="sh">Contact</h2>
      <p className="text-[.9rem] text-[var(--ink2)] leading-[1.85] mb-8" style={{ maxWidth: '48ch' }}>{headline}</p>
      <div className="flex flex-col gap-0">
        {LINKS.map(l => (
          <div key={l.label}
               className="grid gap-4 items-center py-3.5 border-b border-[var(--rule)] last:border-b-0"
               style={{ gridTemplateColumns: '76px 1fr' }}>
            <span className="text-[.6rem] tracking-[.1em] uppercase text-[var(--ink3)]">{l.label}</span>
            <a href={l.href}
               target={l.href.startsWith('mailto') || l.href.startsWith('/') ? undefined : '_blank'}
               rel="noopener noreferrer"
               className="text-[.84rem] text-[var(--hi)] no-underline hover:underline">
              {l.display}
            </a>
          </div>
        ))}
      </div>
      <p className="text-[.65rem] text-[var(--ink3)] mt-10">
        © {new Date().getFullYear()} Michael Ukpeh · Built with Vite + React
      </p>
    </section>
  )
}
