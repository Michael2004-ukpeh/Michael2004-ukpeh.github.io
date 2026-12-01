const rows = [
  { label: 'Inference', chips: [
    { label: 'ONNX Runtime', hi: true }, { label: 'INT8/FP16 Quant.', hi: true },
    { label: 'Whisper ASR' }, { label: 'Kokoro TTS' }, { label: 'vLLM (reading)' },
  ]},
  { label: 'Systems', chips: [
    { label: 'Rust', hi: true }, { label: 'Python', hi: true },
    { label: 'TypeScript' }, { label: 'Axum' }, { label: 'NestJS' }, { label: 'Docker' },
  ]},
  { label: 'Infra', chips: [
    { label: 'AWS' }, { label: 'Azure' }, { label: 'PostgreSQL' }, { label: 'MongoDB' },
  ]},
  { label: 'Blockchain', chips: [
    { label: 'Solana' }, { label: 'Smart Contracts' }, { label: 'Compressed NFTs' },
  ]},
]

export default function Skills() {
  return (
    <section id="skills" className="pt-[52px] pb-3.5 border-t border-[var(--rule)]">
      <p className="sec-n">02 / skills</p>
      <h2 className="sh">Skills</h2>
      {rows.map(row => (
        <div key={row.label} className="grid gap-2.5 items-start py-2.5 border-b border-[var(--rule)] last:border-b-0"
             style={{ gridTemplateColumns: '76px 1fr' }}>
          <span className="text-[.54rem] tracking-[.1em] uppercase text-[var(--ink3)] pt-0.5">{row.label}</span>
          <div className="flex flex-wrap gap-1">
            {row.chips.map(c => (
              <span key={c.label} className={[
                'text-[.6rem] px-1.5 py-0.5 rounded-sm',
                c.hi
                  ? 'bg-[rgba(29,111,164,.07)] border border-[rgba(29,111,164,.4)] text-[var(--hi)]'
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
