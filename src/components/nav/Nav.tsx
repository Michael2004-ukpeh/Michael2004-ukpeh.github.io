import { useMode } from '../../lib/ModeContext'
import type { Mode } from '../../lib/types'

const links = [
  { href: '#about',      label: 'About' },
  { href: '#research',   label: 'Research' },
  { href: '#experience', label: 'Work' },
  { href: '#projects',   label: 'Projects' },
  { href: '#news',       label: 'News' },
]

export default function Nav() {
  const { mode, setMode } = useMode()

  return (
    /* Centered pill nav — fixed top, doesn't span full width */
    <div className="fixed top-5 left-0 right-0 z-20 flex justify-center pointer-events-none">
      <nav className="pointer-events-auto flex items-center gap-1 px-2 py-1.5 rounded-full border border-[var(--rule)]"
           style={{ background: 'rgba(255,255,255,.95)', backdropFilter: 'blur(8px)',
                    boxShadow: '0 1px 8px rgba(0,0,0,.08)' }}>

        {/* Initials avatar */}
        <a href="#top"
           className="w-8 h-8 rounded-full flex items-center justify-center no-underline mr-1 shrink-0"
           style={{ background: 'var(--ink)', color: '#fff', fontSize: '.72rem', fontWeight: 700 }}>
          MU
        </a>

        {links.map(l => (
          <a key={l.href} href={l.href}
             className="no-underline px-3 py-1 rounded-full text-[.78rem] text-[var(--ink2)] transition-all hover:bg-[var(--bg2)] hover:text-[var(--ink)]">
            {l.label}
          </a>
        ))}

        <div className="w-px h-4 mx-1" style={{ background: 'var(--rule)' }} />

        {/* Mode toggle — compact */}
        {(['academia', 'industry'] as Mode[]).map(m => (
          <button key={m}
            onClick={() => setMode(m)}
            className="px-2.5 py-1 rounded-full text-[.72rem] border-none cursor-pointer transition-all"
            style={{
              fontFamily: 'var(--font-mono)',
              background: mode === m ? 'var(--ink)' : 'transparent',
              color: mode === m ? '#fff' : 'var(--ink3)',
            }}>
            {m === 'academia' ? 'acad' : 'dev'}
          </button>
        ))}
      </nav>
    </div>
  )
}
