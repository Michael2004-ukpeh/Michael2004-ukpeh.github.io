import { useState } from 'react'
import { useMode } from '../../lib/ModeContext'
import type { Mode } from '../../lib/types'

const links = [
  { href: '#top',        label: 'Home' },
  { href: '#news',       label: 'News' },
  { href: '#experience', label: 'Work' },
  { href: '#projects',   label: 'Projects' },
  { href: '#research',   label: 'Research' },
  { href: '#skills',     label: 'Skills' },
  { href: '#about',      label: 'About' },
  { href: '#contact',    label: 'Contact' },
]

function SidebarContent({ onLinkClick }: { onLinkClick?: () => void }) {
  const { mode, setMode } = useMode()

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '2.5rem 1.75rem' }}>

      {/* Name + initials */}
      <div style={{ marginBottom: '2rem' }}>
        <a href="#top" onClick={onLinkClick}
           style={{ textDecoration: 'none', display: 'block' }}>
          <div style={{
            width: '2.25rem', height: '2.25rem', borderRadius: '50%',
            background: 'var(--ink)', color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '.72rem', fontWeight: 700, fontFamily: 'var(--font-mono)',
            marginBottom: '.75rem',
          }}>
            MU
          </div>
          <div style={{ fontWeight: 700, fontSize: '.95rem', color: 'var(--ink)', fontFamily: 'var(--font-mono)', lineHeight: 1.2 }}>
            Michael<br />Ukpeh
          </div>
        </a>
        <div style={{ fontSize: '.72rem', color: 'var(--ink3)', marginTop: '.35rem', fontFamily: 'var(--font-mono)' }}>
          {mode === 'academia'
            ? 'CS Researcher · Systems'
            : 'Software Engineer · Backend'}
        </div>
      </div>

      {/* Nav links */}
      <nav style={{ flex: 1 }}>
        <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {links.map(l => (
            <li key={l.href} style={{ marginBottom: '.15rem' }}>
              <a href={l.href} onClick={onLinkClick}
                 style={{
                   display: 'block',
                   padding: '.45rem .6rem',
                   borderRadius: '.35rem',
                   fontSize: '.82rem',
                   fontFamily: 'var(--font-mono)',
                   color: 'var(--ink2)',
                   textDecoration: 'none',
                   transition: 'background .15s, color .15s',
                 }}
                 onMouseEnter={e => {
                   (e.target as HTMLElement).style.background = 'var(--bg2)'
                   ;(e.target as HTMLElement).style.color = 'var(--ink)'
                 }}
                 onMouseLeave={e => {
                   (e.target as HTMLElement).style.background = 'transparent'
                   ;(e.target as HTMLElement).style.color = 'var(--ink2)'
                 }}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Acad / Dev toggle */}
      <div style={{ marginTop: '1.5rem', marginBottom: '1.25rem' }}>
        <div style={{
          display: 'inline-flex', border: '0.0625rem solid var(--rule)',
          borderRadius: '1rem', overflow: 'hidden', fontSize: '.72rem',
        }}>
          {(['academia', 'industry'] as Mode[]).map(m => (
            <button key={m} onClick={() => setMode(m)}
              style={{
                padding: '.35rem .85rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '.72rem',
                border: 'none',
                cursor: 'pointer',
                transition: 'background .15s, color .15s',
                background: mode === m ? 'var(--ink)' : 'transparent',
                color: mode === m ? '#fff' : 'var(--ink3)',
              }}>
              {m === 'academia' ? 'acad' : 'dev'}
            </button>
          ))}
        </div>
      </div>

      {/* Social icons */}
      <div style={{ display: 'flex', gap: '.9rem', alignItems: 'center' }}>
        <a href="https://github.com/Michael2004-ukpeh" target="_blank" rel="noopener noreferrer"
           style={{ color: 'var(--ink3)', textDecoration: 'none' }} title="GitHub">
          <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/>
          </svg>
        </a>
        <a href="https://linkedin.com/in/michael-ukpeh-a732341a6" target="_blank" rel="noopener noreferrer"
           style={{ color: 'var(--ink3)', textDecoration: 'none' }} title="LinkedIn">
          <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
            <circle cx="4" cy="4" r="2"/>
          </svg>
        </a>
        <a href="mailto:marcelukpeh@gmail.com"
           style={{ color: 'var(--ink3)', textDecoration: 'none' }} title="Email">
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
            <rect x="2" y="4" width="20" height="16" rx="2"/>
            <path d="m2 7 10 7 10-7"/>
          </svg>
        </a>
      </div>
    </div>
  )
}

export default function Nav() {
  const [drawerOpen, setDrawerOpen] = useState(false)

  const SIDEBAR_W = '14rem'

  return (
    <>
      {/* ── Desktop sidebar ── */}
      <aside style={{
        position: 'fixed', top: 0, left: 0, bottom: 0,
        width: SIDEBAR_W,
        borderRight: '0.0625rem solid var(--rule)',
        background: 'var(--bg)',
        zIndex: 20,
        overflowY: 'auto',
        display: 'var(--sidebar-display, flex)',
        flexDirection: 'column',
      }} className="sidebar-desktop">
        <SidebarContent />
      </aside>

      {/* ── Mobile hamburger button ── */}
      <button
        onClick={() => setDrawerOpen(true)}
        aria-label="Open menu"
        className="hamburger-btn"
        style={{
          position: 'fixed', top: '1rem', right: '1rem',
          zIndex: 30,
          background: 'var(--bg)',
          border: '0.0625rem solid var(--rule)',
          borderRadius: '.5rem',
          width: '2.5rem', height: '2.5rem',
          display: 'none',
          alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: '0 1px 8px rgba(0,0,0,.07)',
        }}>
        <svg width="18" height="18" fill="none" stroke="var(--ink)" strokeWidth="1.8"
             viewBox="0 0 24 24" strokeLinecap="round">
          <line x1="3" y1="6"  x2="21" y2="6"/>
          <line x1="3" y1="12" x2="21" y2="12"/>
          <line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
      </button>

      {/* ── Mobile drawer overlay ── */}
      {drawerOpen && (
        <div
          onClick={() => setDrawerOpen(false)}
          style={{
            position: 'fixed', inset: 0, zIndex: 40,
            background: 'rgba(0,0,0,.35)',
          }}
        />
      )}

      {/* ── Mobile drawer panel ── */}
      <div style={{
        position: 'fixed', top: 0, left: 0, bottom: 0,
        width: '16rem',
        background: 'var(--bg)',
        borderRight: '0.0625rem solid var(--rule)',
        zIndex: 50,
        transform: drawerOpen ? 'translateX(0)' : 'translateX(-100%)',
        transition: 'transform .25s cubic-bezier(.4,0,.2,1)',
        overflowY: 'auto',
      }}>
        {/* Close button */}
        <button
          onClick={() => setDrawerOpen(false)}
          aria-label="Close menu"
          style={{
            position: 'absolute', top: '.75rem', right: '.75rem',
            background: 'transparent', border: 'none',
            cursor: 'pointer', color: 'var(--ink3)', padding: '.25rem',
          }}>
          <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8"
               viewBox="0 0 24 24" strokeLinecap="round">
            <line x1="18" y1="6"  x2="6"  y2="18"/>
            <line x1="6"  y1="6"  x2="18" y2="18"/>
          </svg>
        </button>
        <SidebarContent onLinkClick={() => setDrawerOpen(false)} />
      </div>
    </>
  )
}
