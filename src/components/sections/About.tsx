import { useMode } from '../../lib/ModeContext'

export default function About() {
  const { mode } = useMode()
  const isAcad = mode === 'academia'

  return (
    <section id="about" className="pt-[64px] pb-4 border-t border-[var(--rule)]">
      <p className="sec-n">01 / about</p>
      <h2 className="sh">About</h2>

      {isAcad ? (
        <div className="space-y-4 text-[.9rem] text-[var(--ink2)] leading-[1.9]">
          <p>
            I'm a software engineer and researcher based in Nigeria. I build systems — schedulers, inference pipelines, event-driven backends — and I study the ones I build. My current research asks whether classical OS scheduling theory transfers to CPU-hosted LLM inference.
          </p>
          <p>
            Working with Dr. Ugochi A. Okengwu at the University of Port Harcourt, I built a Rust + Apache Kafka request scheduler to measure this empirically: SJF improved throughput by 82% and reduced P50 latency by 65% over FCFS on the same hardware. A preprint was submitted to the MLForSys workshop at NeurIPS 2026 and is under revision.
          </p>
          <p>
            I graduated First Class Honours (4.51/5.00, Best in CS out of 114 graduates) from the University of Port Harcourt. I read OS, distributed systems, and inference papers and write for engineers who learned systems before they learned ML.
          </p>
        </div>
      ) : (
        <div className="space-y-4 text-[.9rem] text-[var(--ink2)] leading-[1.9]">
          <p>
            Software engineer based in Nigeria, focused on backend infrastructure and systems programming. I build things that run in production — inference pipelines, event-driven backends, APIs, and the internal tooling that makes teams move faster.
          </p>
          <p>
            Recent work: CPU-only inference for Whisper ASR and Kokoro TTS with ONNX Runtime at STAI App; an AI content visibility tool at TechHub Square; Solana payment infrastructure at Ivorypay. I've shipped across the stack in Rust, Python, and TypeScript.
          </p>
          <p>
            First Class CS Honours (4.51/5.00, Best Graduating Student), University of Port Harcourt.
          </p>
        </div>
      )}
    </section>
  )
}
