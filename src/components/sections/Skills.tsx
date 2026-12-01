const rows = [
  { label: 'Languages', chips: [
    { label: 'Rust', hi: true }, { label: 'Python', hi: true },
    { label: 'TypeScript', hi: true }, { label: 'Go' },
  ]},
  { label: 'ML / Infra', chips: [
    { label: 'ONNX Runtime', hi: true }, { label: 'Apache Kafka', hi: true },
    { label: 'PyTorch' }, { label: 'Docker' }, { label: 'Kubernetes' },
  ]},
  { label: 'Backend', chips: [
    { label: 'PostgreSQL' }, { label: 'MongoDB' }, { label: 'Express.js' }, { label: 'NestJS' },
  ]},
  { label: 'Cloud', chips: [
    { label: 'AWS' }, { label: 'Azure' }, { label: 'Git' }, { label: 'Jupyter' },
  ]},
  { label: 'Blockchain', chips: [
    { label: 'Solana' }, { label: 'Smart Contracts' }, { label: 'TypeScript SDK' },
  ]},
]

export default function Skills() {
  return (
    <section id="skills" className="pt-[64px] pb-4 border-t border-[var(--rule)]">
      <p className="sec-n">02 / skills</p>
      <h2 className="sh">Skills</h2>
      {rows.map(row => (
        <div key={row.label} className="grid gap-3 items-start py-3.5 border-b border-[var(--rule)] last:border-b-0"
             style={{ gridTemplateColumns: '90px 1fr' }}>
          <span className="text-[.6rem] tracking-[.1em] uppercase text-[var(--ink3)] pt-0.5">{row.label}</span>
          <div className="flex flex-wrap gap-1.5">
            {row.chips.map(c => (
              <span key={c.label} className={[
                'text-[.68rem] px-2 py-0.5 rounded-sm',
                c.hi
                  ? 'bg-[rgba(126,184,212,.08)] border border-[rgba(126,184,212,.35)] text-[var(--hi)]'
                  : 'bg-[var(--bg2)] border border-[var(--rule)] text-[var(--ink2)]',
              ].join(' ')}>
                {c.label}
              </span>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
