import { useMode } from '../../lib/ModeContext'
import type { Mode } from '../../lib/types'

const links = [
  { href: '#news',       label: 'News' },
  { href: '#experience', label: 'Work' },
  { href: '#projects',   label: 'Projects' },
  { href: '#research',   label: 'Research' },
  { href: '#about',      label: 'About' },
]

export default function Nav() {
  const { mode, setMode } = useMode()

  return (
    <div className="fixed top-5 left-0 right-0 z-20 flex justify-center pointer-events-none">
      <nav className="pointer-events-auto flex items-center gap-0.5 px-1.5 py-1.5 rounded-full border border-[var(--rule)]"
           style={{ background: 'rgba(255,255,255,.96)', backdropFilter: 'blur(10px)',
                    boxShadow: '0 1px 12px rgba(0,0,0,.07)' }}>

        {/* Initials */}
        <a href="#top"
           className="w-[1.75rem] h-[1.75rem] rounded-full flex items-center justify-center no-underline shrink-0 mr-0.5"
           style={{ background: 'var(--ink)', color: '#fff', fontSize: '.68rem', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
          MU
        </a>

        {links.map(l => (
          <a key={l.href} href={l.href}
             className="no-underline px-2.5 py-1 rounded-full text-[.72rem] transition-all hover:bg-[var(--bg2)]"
             style={{ color: 'var(--ink2)', fontFamily: 'var(--font-mono)' }}>
            {l.label}
          </a>
        ))}

        <div className="w-[0.0625rem] h-[0.875rem] mx-1" style={{ background: 'var(--rule)' }} />

        {/* acad / dev toggle — small */}
        {(['academia', 'industry'] as Mode[]).map(m => (
          <button key={m} onClick={() => setMode(m)}
            className="px-2.5 py-1 rounded-full text-[.68rem] border-none cursor-pointer transition-all"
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
