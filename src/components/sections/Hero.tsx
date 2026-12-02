import { useMode } from '../../lib/ModeContext'
import { useState } from 'react'

const HAS_PHOTO = false

function Avatar() {
  const [err, setErr] = useState(false)

  if (HAS_PHOTO && !err) {
    return (
      <img src="/photo.jpg" alt="Michael Ukpeh"
           onError={() => setErr(true)}
           style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
    )
  }

  // Minimal line-art — replace with real photo by setting HAS_PHOTO = true
  return (
    <svg viewBox="0 0 120 140" fill="none" xmlns="http://www.w3.org/2000/svg"
         style={{ width: '100%', height: '100%' }}>
      <ellipse cx="60" cy="48" rx="28" ry="32" stroke="#333" strokeWidth="1.5" fill="none"/>
      <path d="M44 76 Q40 90 20 102 Q40 110 60 112 Q80 110 100 102 Q80 90 76 76"
            stroke="#333" strokeWidth="1.5" fill="none" strokeLinejoin="round"/>
      <ellipse cx="49" cy="46" rx="4" ry="4.5" stroke="#333" strokeWidth="1.2" fill="none"/>
      <ellipse cx="71" cy="46" rx="4" ry="4.5" stroke="#333" strokeWidth="1.2" fill="none"/>
      <circle cx="50" cy="47" r="1.5" fill="#333"/>
      <circle cx="72" cy="47" r="1.5" fill="#333"/>
      <path d="M60 52 Q57 60 54 62 Q60 64 66 62 Q63 60 60 52" stroke="#333" strokeWidth="1.1" fill="none"/>
      <path d="M50 70 Q55 74 60 74 Q65 74 70 70" stroke="#333" strokeWidth="1.3" fill="none" strokeLinecap="round"/>
      <path d="M43 40 Q49 37 55 39" stroke="#333" strokeWidth="1.1" fill="none" strokeLinecap="round"/>
      <path d="M65 39 Q71 37 77 40" stroke="#333" strokeWidth="1.1" fill="none" strokeLinecap="round"/>
    </svg>
  )
}

export default function Hero() {
  const { mode } = useMode()
  const isAcad = mode === 'academia'

  return (
    <section id="top" className="pt-16 pb-16">
      <div className="flex gap-8 items-start" style={{ flexWrap: 'wrap' }}>

        {/* Photo — left col */}
        <div className="hero-photo shrink-0 overflow-hidden" style={{ width: '12.5rem', height: '14.375rem', border: '0.0625rem solid var(--rule)' }}>
          <Avatar />
        </div>

        {/* Right col */}
        <div className="flex-1 min-w-0">
          {/* Dashed name box — Jesse Paul signature */}
          <div className="mb-5 inline-block px-4 py-3"
               style={{ border: '0.09375rem dashed var(--ink)', fontSize: 'clamp(1.1rem, 3vw, 1.6rem)',
                        fontWeight: 700, letterSpacing: '.04em', lineHeight: 1.1 }}>
            MICHAEL UKPEH
          </div>

          <p className="text-[.9rem] leading-[1.8] mb-5" style={{ color: 'var(--ink2)', maxWidth: '65ch' }}>
            {isAcad
              ? "I'm a software engineer and researcher. I build systems — schedulers, inference pipelines, event-driven backends — and study the ones I build. Currently asking whether classical OS scheduling theory transfers to CPU-hosted LLM inference."
              : "I'm a software engineer focused on backend infrastructure and systems programming. I build things that run in production — inference stacks, event-driven backends, APIs, internal tooling that makes teams move faster."}
          </p>

          {/* Links row — icon links left, Resume PDF right */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              {/* LinkedIn */}
              <a href="https://linkedin.com/in/michael-ukpeh-a732341a6" target="_blank" rel="noopener noreferrer"
                 className="no-underline" style={{ color: 'var(--ink3)' }} title="LinkedIn">
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </a>
              {/* GitHub */}
              <a href="https://github.com/Michael2004-ukpeh" target="_blank" rel="noopener noreferrer"
                 className="no-underline" style={{ color: 'var(--ink3)' }} title="GitHub">
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/>
                </svg>
              </a>
              {/* Email */}
              <a href="mailto:marcelukpeh@gmail.com"
                 className="no-underline" style={{ color: 'var(--ink3)' }} title="Email">
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                  <path d="m2 7 10 7 10-7"/>
                </svg>
              </a>
            </div>

            {/* My Resume PDF — right aligned, inline text style */}
            <a href={isAcad ? '/cv-academic.pdf' : '/cv-dev.pdf'}
               download target="_blank" rel="noopener noreferrer"
               className="flex items-center gap-1.5 no-underline text-[.85rem]"
               style={{ color: 'var(--ink)', borderBottom: '0.0625rem solid var(--ink)' }}>
              My Resume
              <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v12M6 11l6 6 6-6M3 20h18"/>
              </svg>
              <span style={{ fontSize: '.72rem', color: 'var(--ink3)', borderBottom: 'none' }}>PDF</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
