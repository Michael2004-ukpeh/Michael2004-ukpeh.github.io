import { useMode } from '../../lib/ModeContext'

export default function About() {
  const { mode } = useMode()
  const isAcad = mode === 'academia'

  return (
    <section id="about" className="pt-10 pb-4 border-t border-[var(--rule)]">
      <h2 className="sh">About</h2>
      <div className="text-[.9rem] leading-[1.9]" style={{ color: 'var(--ink2)', maxWidth: '60ch' }}>
        {isAcad ? (
          <>
            <p className="mb-4">
              Software engineer and researcher based in Nigeria. I build systems and study them —
              my current research asks whether classical OS scheduling theory transfers to CPU-hosted LLM inference.
              Working with Dr. Ugochi A. Okengwu at UNIPORT, I built a Rust + Kafka scheduler that showed
              SJF improved throughput 82% and cut P50 latency 65% over FCFS on the same hardware.
            </p>
            <p>
              First Class Honours, 4.51/5.00 — Best Graduating Student in CS, UNIPORT (114 graduates, from an admitted cohort of 180).
              I read OS, distributed systems, and inference papers, and write for engineers who learned
              systems before ML.
            </p>
          </>
        ) : (
          <>
            <p className="mb-4">
              Backend engineer based in Nigeria. I build things that run in production —
              inference pipelines, event-driven backends, APIs, internal tooling.
              Recent work spans CPU-only ASR/TTS inference at STAI App, AI content visibility at TechHub Square,
              and Solana payment infrastructure at Ivorypay.
            </p>
            <p>
              First Class CS Honours, 4.51/5.00 — Best Graduating Student, UNIPORT.
            </p>
          </>
        )}
      </div>
    </section>
  )
}
