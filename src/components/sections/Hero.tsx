import { useMode } from '../../lib/ModeContext'

export default function Hero() {
  const { mode } = useMode()
  const isAcad = mode === 'academia'

  return (
    <section id="top" className="pt-20 pb-14 border-b border-[var(--rule)]">
      <p className="font-mono text-[.65rem] tracking-[.2em] uppercase text-[var(--ink3)] mb-4">
        {isAcad ? 'software engineer · researcher' : 'software engineer · systems & infrastructure'}
      </p>

      <h1 className="font-serif font-light leading-[1.05] text-[var(--ink)] mb-6"
          style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)' }}>
        Michael<br />Ukpeh
      </h1>

      <p className="font-mono text-[.95rem] text-[var(--ink2)] leading-[1.9] mb-8"
         style={{ maxWidth: '55ch' }}>
        {isAcad
          ? 'I build inference systems that run where GPUs don\'t exist — schedulers, pipelines, and the low-level plumbing that makes language models usable on commodity hardware. I also do research: measuring whether classical OS scheduling theory transfers to CPU-hosted LLM inference.'
          : 'Software engineer focused on backend infrastructure and systems programming. I ship production systems — inference pipelines, event-driven backends, APIs, and the plumbing that makes products actually scale.'}
      </p>

      <div className="flex flex-wrap gap-2.5">
        <a href="https://github.com/Michael2004-ukpeh" target="_blank" rel="noopener noreferrer" className="soc">
          GitHub
        </a>
        <a href="https://linkedin.com/in/michael-ukpeh-a732341a6" target="_blank" rel="noopener noreferrer" className="soc">
          LinkedIn
        </a>
        <a href="mailto:marcelukpeh@gmail.com" className="soc">
          Email
        </a>
      </div>
    </section>
  )
}
