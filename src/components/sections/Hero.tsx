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
      <ellipse cx="60" cy="48" rx="28" ry="32" stroke="var(--ink2)" strokeWidth="1.5" fill="none"/>
      {/* neck + shoulders */}
      <path d="M44 76 Q40 90 20 102 Q40 110 60 112 Q80 110 100 102 Q80 90 76 76"
            stroke="var(--ink2)" strokeWidth="1.5" fill="none" strokeLinejoin="round"/>
      {/* eyes */}
      <ellipse cx="49" cy="46" rx="4" ry="4.5" stroke="var(--ink2)" strokeWidth="1.2" fill="none"/>
      <ellipse cx="71" cy="46" rx="4" ry="4.5" stroke="var(--ink2)" strokeWidth="1.2" fill="none"/>
      {/* pupils */}
      <circle cx="50" cy="47" r="1.5" fill="var(--ink2)"/>
      <circle cx="72" cy="47" r="1.5" fill="var(--ink2)"/>
      {/* nose */}
      <path d="M60 52 Q57 60 54 62 Q60 64 66 62 Q63 60 60 52" stroke="var(--ink2)" strokeWidth="1.1" fill="none"/>
      {/* mouth */}
      <path d="M50 70 Q55 74 60 74 Q65 74 70 70" stroke="var(--ink2)" strokeWidth="1.3" fill="none" strokeLinecap="round"/>
      {/* brow */}
      <path d="M43 40 Q49 37 55 39" stroke="var(--ink2)" strokeWidth="1.1" fill="none" strokeLinecap="round"/>
      <path d="M65 39 Q71 37 77 40" stroke="var(--ink2)" strokeWidth="1.1" fill="none" strokeLinecap="round"/>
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
          <h1 className="font-sans leading-[1.0] text-[var(--ink)] mb-5"
              style={{ fontSize: 'clamp(3.2rem, 7vw, 5.5rem)', fontWeight: 700, letterSpacing: '-0.02em' }}>
            Michael Ukpeh
          </h1>

          <p className="text-[1.1rem] text-[var(--ink2)] leading-[1.75] mb-3"
             style={{ maxWidth: '52ch', fontWeight: 400 }}>
            {isAcad
              ? 'Software engineer and researcher. I build systems — schedulers, inference pipelines, event-driven backends — and study the ones I build.'
              : 'Software engineer focused on backend infrastructure and systems programming. I build things that run in production.'}
          </p>

          <p className="text-[1rem] text-[var(--ink2)] leading-[1.75] mb-8"
             style={{ maxWidth: '52ch' }}>
            {isAcad
              ? 'Currently researching OS scheduling theory applied to CPU-hosted LLM inference at UNIPORT.'
              : <>Easy to reach at <a href="mailto:marcelukpeh@gmail.com" style={{ color: 'var(--ink)', borderBottom: '1px solid var(--ink)' }}>marcelukpeh@gmail.com</a>.</>}
          </p>

          <div className="flex flex-wrap gap-3">
            <a href={isAcad ? '/cv-academic.pdf' : '/cv-dev.pdf'}
               download target="_blank" rel="noopener noreferrer"
               className="flex items-center gap-2 no-underline"
               style={{ background: 'var(--ink)', color: '#fff', fontSize: '.9rem', fontWeight: 500,
                        padding: '.6rem 1.4rem', borderRadius: '999px', letterSpacing: '-.01em' }}>
              <svg width="13" height="13" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 1v7M3 6l3 3 3-3M2 11h8"/>
              </svg>
              Download résumé
            </a>
            <a href="https://linkedin.com/in/michael-ukpeh-a732341a6" target="_blank" rel="noopener noreferrer"
               className="flex items-center gap-2 no-underline"
               style={{ background: 'transparent', color: 'var(--ink)', fontSize: '.9rem', fontWeight: 500,
                        padding: '.6rem 1.4rem', borderRadius: '999px', border: '1.5px solid var(--rule)',
                        letterSpacing: '-.01em' }}>
              LinkedIn →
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
