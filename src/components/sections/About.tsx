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
            I'm a self-taught ML systems engineer based in Nigeria, applying to PhD programs in ML Systems for Fall 2027. My work focuses on making LLM inference efficient on hardware that most of the world actually has — commodity CPUs, edge devices, constrained cloud VMs.
          </p>
          <p>
            My current research asks: can classical scheduling theory — shortest-job-first, preemption, admission control — be applied to LLM request queues to improve tail latency without GPU hardware? Early results say yes, with meaningful gains on p95/p99 latency for mixed-length workloads.
          </p>
          <p>
            I graduated First Class (4.51/5.0, Best in CS) from the University of Port Harcourt. I'm a 2026 ELAI Fellow. I read operating systems, distributed systems, and ML systems papers obsessively — and I write about what I find for engineers who learned systems before they learned ML.
          </p>
        </div>
      ) : (
        <div className="space-y-3 text-[.78rem] text-[var(--ink2)] leading-[1.85]">
          <p>
            ML Systems Engineer with a track record of shipping inference pipelines that work in production — no GPUs, no unlimited cloud budgets. I build the layer between research models and real users.
          </p>
          <p>
            At Condu.it I designed and deployed a full CPU inference stack (Whisper ASR + Kokoro TTS + LLaMA) using ONNX Runtime with INT8 quantisation, achieving 3× latency reduction and serving 10k+ users with zero GPU dependency.
          </p>
          <p>
            I write clearly, ship fast, and care about the systems details that make models actually usable. First Class CS (University of Port Harcourt), 2026 ELAI Fellow.
          </p>
        </div>
      )}
    </section>
  )
}
