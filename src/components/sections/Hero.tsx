import { useMode } from '../../lib/ModeContext'

export default function Hero() {
  const { mode } = useMode()
  const isAcad = mode === 'academia'

  return (
    <section id="top" className="pt-16 pb-10 border-b border-[var(--rule)]">
      <p className="font-mono text-[.6rem] tracking-[.18em] uppercase text-[var(--ink3)] mb-3">
        {isAcad ? 'ml systems · phd applicant fall 2027' : 'ml systems engineer · available 2027'}
      </p>

      <h1 className="font-serif font-light text-[2.6rem] leading-[1.1] text-[var(--ink)] mb-4">
        Michael<br />Ukpeh
      </h1>

      <p className="text-[.84rem] text-[var(--ink2)] leading-[1.85] max-w-[42ch] mb-6">
        {isAcad
          ? 'I build inference systems that run where GPUs don\'t exist. My research sits at the intersection of scheduling theory and LLM serving — asking how classical OS ideas (SJF, preemption, admission control) transfer to the new bottlenecks of transformer inference.'
          : 'I ship ML systems that work in the real world — no A100s, no unlimited budgets. INT8-quantised pipelines, CPU inference at scale, and the systems plumbing that makes models actually usable.'}
      </p>

      <div className="flex flex-wrap gap-2">
        <a href="https://github.com/Michael2004-ukpeh" target="_blank" rel="noopener noreferrer" className="soc">
          GitHub
        </a>
        <a href="https://linkedin.com/in/michaelukpeh" target="_blank" rel="noopener noreferrer" className="soc">
          LinkedIn
        </a>
        {isAcad && (
          <a href="https://scholar.google.com" target="_blank" rel="noopener noreferrer" className="soc">
            Scholar
          </a>
        )}
        <a href="mailto:marcelukpeh@gmail.com" className="soc">
          Email
        </a>
      </div>
    </section>
  )
}
