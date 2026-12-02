import { useMode } from '../../lib/ModeContext'
import { useState } from 'react'

const HAS_PHOTO = true

function Avatar() {
  const [err, setErr] = useState(false)

  if (HAS_PHOTO && !err) {
    return (
      <img src="/photo.jpg" alt="Michael Ukpeh"
           onError={() => setErr(true)}
           style={{
             width: '100%', height: '100%',
             objectFit: 'cover',
             objectPosition: 'center 15%',
             display: 'block',
           }} />
    )
  }

  return (
    <svg viewBox="0 0 120 140" fill="none" xmlns="http://www.w3.org/2000/svg"
         style={{ width: '100%', height: '100%' }}>
      <ellipse cx="60" cy="48" rx="28" ry="32" stroke="#333" strokeWidth="1.5" fill="none"/>
      <path d="M44 76 Q40 90 20 102 Q40 110 60 112 Q80 110 100 102 Q80 90 76 76"
            stroke="#333" strokeWidth="1.5" fill="none" strokeLinejoin="round"/>
    </svg>
  )
}

export default function Hero() {
  const { mode } = useMode()
  const isAcad = mode === 'academia'

  return (
    <section id="top" className="hero-section">

      {/* ── Mobile layout: photo top, content below ── */}
      <div className="hero-photo-mobile">
        <Avatar />
      </div>

      {/* ── Desktop layout: photo left, content right ── */}
      <div className="hero-row">

        <div className="hero-photo-desktop">
          <Avatar />
        </div>

        <div className="hero-content">
          {/* Dashed name box */}
          <div className="hero-name">
            MICHAEL UKPEH
          </div>

          <p className="hero-bio">
            {isAcad
              ? "I'm a software engineer and researcher. I build systems — schedulers, inference pipelines, event-driven backends — and study the ones I build. Currently asking whether classical OS scheduling theory transfers to CPU-hosted LLM inference."
              : "I'm a software engineer focused on backend infrastructure and systems programming. I build things that run in production — inference stacks, event-driven backends, APIs, internal tooling that makes teams move faster."}
          </p>

          {/* Links row */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <a href="https://linkedin.com/in/michael-ukpeh-a732341a6" target="_blank" rel="noopener noreferrer"
                 style={{ color: 'var(--ink3)', textDecoration: 'none' }} title="LinkedIn">
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </a>
              <a href="https://github.com/Michael2004-ukpeh" target="_blank" rel="noopener noreferrer"
                 style={{ color: 'var(--ink3)', textDecoration: 'none' }} title="GitHub">
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/>
                </svg>
              </a>
              <a href="mailto:marcelukpeh@gmail.com"
                 style={{ color: 'var(--ink3)', textDecoration: 'none' }} title="Email">
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                  <path d="m2 7 10 7 10-7"/>
                </svg>
              </a>
            </div>

            <a href={isAcad ? '/Michael_Ukpeh_CV_Academic.pdf' : '/Michael_Ukpeh_CV_Dev.pdf'}
               download target="_blank" rel="noopener noreferrer"
               style={{
                 display: 'flex', alignItems: 'center', gap: '.4rem',
                 color: 'var(--ink)', textDecoration: 'none',
                 fontSize: '.85rem', borderBottom: '0.0625rem solid var(--ink)',
               }}>
              My Resume
              <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8"
                   viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v12M6 11l6 6 6-6M3 20h18"/>
              </svg>
              <span style={{ fontSize: '.72rem', color: 'var(--ink3)' }}>PDF</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
