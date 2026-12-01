import { useMode } from '../../lib/ModeContext'

export default function About() {
  const { mode } = useMode()
  const isAcad = mode === 'academia'

  return (
    <section id="about" className="pt-[52px] pb-3.5 border-t border-[var(--rule)]">
      <p className="sec-n">01 / about</p>
      <h2 className="sh">About</h2>

      {isAcad ? (
        <div className="space-y-3 text-[.78rem] text-[var(--ink2)] leading-[1.85]">
          <p>
            I'm a software engineer and researcher based in Nigeria, applying to PhD programs in ML Systems for Fall 2027. My work focuses on making LLM inference efficient on hardware that most of the world actually has — commodity CPUs and constrained environments.
          </p>
          <p>
            My current research, advised by Dr. Ugochi A. Okengwu at the University of Port Harcourt, asks whether classical OS scheduling theory transfers to CPU-hosted LLM inference. I built a Rust + Apache Kafka scheduler to measure this empirically: SJF improved throughput by 82% and reduced P50 latency by 65% over FCFS on the same hardware. A preprint was submitted to the MLForSys workshop at NeurIPS 2026 and is under revision.
          </p>
          <p>
            I graduated First Class Honours (4.51/5.00, Best in CS out of 114 graduates) from the University of Port Harcourt. I read operating systems, distributed systems, and ML systems papers and write for engineers who learned systems before they learned ML.
          </p>
        </div>
      ) : (
        <div className="space-y-3 text-[.78rem] text-[var(--ink2)] leading-[1.85]">
          <p>
            Software engineer with a focus on ML systems and backend infrastructure. I build the layer between research models and real users — CPU inference pipelines, event-driven backends, and the systems plumbing that makes AI products work in production.
          </p>
          <p>
            Recent work includes shipping CPU-only inference for Whisper ASR and Kokoro TTS with ONNX Runtime at STAI App, cutting deployment costs in low-resource settings, and building an AI content visibility tool at TechHub Square. Earlier: Solana smart contracts and payment infrastructure at Ivorypay.
          </p>
          <p>
            First Class CS Honours (4.51/5.00, Best Graduating Student), University of Port Harcourt. Two published papers. I build in Rust, Python, and TypeScript.
          </p>
        </div>
      )}
    </section>
  )
}
