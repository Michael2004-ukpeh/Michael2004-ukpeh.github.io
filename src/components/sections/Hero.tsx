import { useMode } from '../../lib/ModeContext'

export default function Hero() {
  const { mode } = useMode()
  const isAcad = mode === 'academia'

  return (
    <section id="top" className="pt-16 pb-10 border-b border-[var(--rule)]">
      <p className="font-mono text-[.6rem] tracking-[.18em] uppercase text-[var(--ink3)] mb-3">
        {isAcad ? 'ml systems · phd applicant fall 2027' : 'software engineer · ml systems'}
      </p>

      <h1 className="font-serif font-light text-[2.6rem] leading-[1.1] text-[var(--ink)] mb-4">
        Michael<br />Ukpeh
      </h1>

      <p className="text-[.84rem] text-[var(--ink2)] leading-[1.85] max-w-[42ch] mb-6">
        {isAcad
          ? 'I build inference systems that run where GPUs don\'t exist. My research asks whether classical scheduling theory — SJF, preemption, admission control — transfers to CPU-hosted LLM inference. Early results: SJF improves throughput by 82% and cuts P50 latency by 65% over FCFS.'
          : 'Software engineer focused on ML systems and backend infrastructure. I ship CPU-only inference pipelines, event-driven backends, and the systems plumbing that makes AI products actually work in production.'}
      </p>

      <div className="flex flex-wrap gap-2">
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
