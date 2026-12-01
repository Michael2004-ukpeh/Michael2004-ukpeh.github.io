import { useMode } from '../../lib/ModeContext'

const academiaStats = [
  { value: '2',    label: 'Published papers' },
  { value: '1',    label: 'Preprint in prep.' },
  { value: '500+', label: 'OSS GitHub stars' },
  { value: '3',    label: 'Prod. ML systems' },
]

const industryStats = [
  { value: '3',    label: 'Production ML systems shipped' },
  { value: '500+', label: 'GitHub stars across OSS tools' },
  { value: '10k+', label: 'Active users on shipped products' },
  { value: '4',    label: 'Engineering teams collaborated with' },
]

export default function Impact() {
  const { mode } = useMode()
  const stats = mode === 'academia' ? academiaStats : industryStats

  return (
    <section id="impact" className="pt-[52px] pb-3.5 border-t border-[var(--rule)]">
      <p className="sec-n">07 / impact</p>
      <h2 className="sh">Impact</h2>
      <div className="grid grid-cols-2 gap-px bg-[var(--rule)] border border-[var(--rule)]">
        {stats.map(s => (
          <div key={s.label} className="bg-[var(--bg)] p-4">
            <p className="font-mono text-[1.6rem] font-medium text-[var(--hi)] leading-none mb-1">{s.value}</p>
            <p className="text-[.65rem] text-[var(--ink2)] leading-snug">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
