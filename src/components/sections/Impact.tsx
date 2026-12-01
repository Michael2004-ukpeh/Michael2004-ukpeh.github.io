import { useMode } from '../../lib/ModeContext'

const academiaStats = [
  { value: '2',   label: 'Published papers' },
  { value: '1',   label: 'Preprint under revision' },
  { value: '82%', label: 'Throughput gain — SJF over FCFS' },
  { value: '65%', label: 'P50 latency reduction on CPU' },
]

const industryStats = [
  { value: '82%', label: 'Throughput improvement — LLM scheduler' },
  { value: '65%', label: 'P50 latency cut on CPU inference' },
  { value: '40%', label: 'Dev-time reduction at SkyTrade' },
  { value: '114', label: 'Graduates — ranked #1 in CS cohort' },
]

export default function Impact() {
  const { mode } = useMode()
  const stats = mode === 'academia' ? academiaStats : industryStats

  return (
    <section id="impact" className="pt-[64px] pb-4 border-t border-[var(--rule)]">
      <p className="sec-n">07 / impact</p>
      <h2 className="sh">Impact</h2>
      <div className="grid grid-cols-2 gap-px bg-[var(--rule)] border border-[var(--rule)]">
        {stats.map(s => (
          <div key={s.label} className="bg-[var(--bg2)] p-6">
            <p className="font-mono text-[2.2rem] font-medium text-[var(--hi)] leading-none mb-2">{s.value}</p>
            <p className="text-[.75rem] text-[var(--ink2)] leading-snug">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
