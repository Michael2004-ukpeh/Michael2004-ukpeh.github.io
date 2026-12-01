import { useMode } from '../../lib/ModeContext'
import { useState } from 'react'

// Swap this to true once you drop a real photo at /public/photo.jpg
const HAS_PHOTO = false

function Avatar() {
  const [err, setErr] = useState(false)

  if (HAS_PHOTO && !err) {
    return (
      <img
        src="/photo.jpg"
        alt="Michael Ukpeh"
        onError={() => setErr(true)}
        className="w-full h-full object-cover"
        style={{ display: 'block' }}
      />
    )
  }

  // Minimal line-art SVG avatar — intentional placeholder
  return (
    <svg viewBox="0 0 120 140" fill="none" xmlns="http://www.w3.org/2000/svg"
         style={{ width: '100%', height: '100%' }}>
      {/* head */}
      <ellipse cx="60" cy="48" rx="28" ry="32" stroke="var(--ink3)" strokeWidth="1.5" fill="none"/>
      {/* neck + shoulders */}
      <path d="M44 76 Q40 90 20 102 Q40 110 60 112 Q80 110 100 102 Q80 90 76 76"
            stroke="var(--ink3)" strokeWidth="1.5" fill="none" strokeLinejoin="round"/>
      {/* eyes */}
      <ellipse cx="49" cy="46" rx="4" ry="4.5" stroke="var(--ink3)" strokeWidth="1.2" fill="none"/>
      <ellipse cx="71" cy="46" rx="4" ry="4.5" stroke="var(--ink3)" strokeWidth="1.2" fill="none"/>
      {/* pupils */}
      <circle cx="50" cy="47" r="1.5" fill="var(--ink3)"/>
      <circle cx="72" cy="47" r="1.5" fill="var(--ink3)"/>
      {/* nose */}
      <path d="M60 52 Q57 60 54 62 Q60 64 66 62 Q63 60 60 52" stroke="var(--ink3)" strokeWidth="1.1" fill="none"/>
      {/* mouth */}
      <path d="M50 70 Q55 74 60 74 Q65 74 70 70" stroke="var(--ink3)" strokeWidth="1.3" fill="none" strokeLinecap="round"/>
      {/* brow */}
      <path d="M43 40 Q49 37 55 39" stroke="var(--ink3)" strokeWidth="1.1" fill="none" strokeLinecap="round"/>
      <path d="M65 39 Q71 37 77 40" stroke="var(--ink3)" strokeWidth="1.1" fill="none" strokeLinecap="round"/>
    </svg>
  )
}

export default function Hero() {
  const { mode } = useMode()
  const isAcad = mode === 'academia'

  return (
    <section id="top" className="pt-20 pb-14 border-b border-[var(--rule)]">
      <div className="flex items-start gap-10">
        {/* text */}
        <div className="flex-1 min-w-0">
          <p className="font-mono text-[.65rem] tracking-[.2em] uppercase text-[var(--ink3)] mb-4">
            {isAcad ? 'software engineer · researcher' : 'software engineer · systems & infrastructure'}
          </p>

          <h1 className="font-serif font-light leading-[1.05] text-[var(--ink)] mb-6"
              style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)' }}>
            Michael<br />Ukpeh
          </h1>

          <p className="font-mono text-[.9rem] text-[var(--ink2)] leading-[1.9] mb-8"
             style={{ maxWidth: '52ch' }}>
            {isAcad
              ? 'I build inference systems that run where GPUs don\'t exist — schedulers, pipelines, and the low-level plumbing that makes language models usable on commodity hardware. I also do research: measuring whether classical OS scheduling theory transfers to CPU-hosted LLM inference.'
              : 'Software engineer focused on backend infrastructure and systems programming. I ship production systems — inference pipelines, event-driven backends, APIs, and the plumbing that makes products actually scale.'}
          </p>

          <div className="flex flex-wrap gap-2.5">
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
        </div>

        {/* photo / avatar */}
        <div className="flex-shrink-0 overflow-hidden rounded-sm border border-[var(--rule)]"
             style={{ width: 160, height: 180, background: 'var(--bg2)' }}>
          <Avatar />
        </div>
      </div>
    </section>
  )
}
