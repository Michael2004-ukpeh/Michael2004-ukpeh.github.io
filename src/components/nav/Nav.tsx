import { useMode } from '../../lib/ModeContext'
import type { Mode } from '../../lib/types'

const links = [
  { href: '#about',      label: 'about' },
  { href: '#research',   label: 'research' },
  { href: '#experience', label: 'experience' },
  { href: '#projects',   label: 'projects' },
  { href: '#news',       label: 'news' },
]

export default function Nav() {
  const { mode, setMode } = useMode()

  return (
    <nav className="h-[56px] flex items-center justify-between px-10 sticky top-0 z-20 border-b border-[var(--rule)] backdrop-blur-sm"
         style={{ background: 'rgba(245,245,240,.97)' }}>

      <a href="#top" className="text-[.88rem] text-[var(--ink)] no-underline tracking-wide">
        ~/<em className="not-italic text-[var(--hi)]">michael</em>
      </a>

      <ul className="nav-links flex items-center gap-2 list-none m-0 p-0">
        {links.map(l => (
          <li key={l.href}>
            <a href={l.href}
               className="text-[.68rem] tracking-wide text-[var(--ink2)] no-underline px-2.5 py-1.5 border border-transparent rounded-sm transition-all hover:text-[var(--ink)] hover:border-[var(--rule)]">
              {l.label}
            </a>
          </li>
        ))}

        <li>
          <div className="flex items-center border border-[var(--rule)] rounded-sm overflow-hidden"
               style={{ background: 'var(--bg3)' }}>
            {(['academia', 'industry'] as Mode[]).map((m, i) => (
              <span key={m} className="contents">
                {i === 1 && <div className="w-px h-4 bg-[var(--rule)]" />}
                <button
                  onClick={() => setMode(m)}
                  className="text-[.65rem] tracking-widest lowercase px-3 py-1.5 border-none cursor-pointer transition-all"
                  style={{
                    fontFamily: 'var(--font-mono)',
                    background: mode === m ? '#fff' : 'transparent',
                    color: mode === m
                      ? (m === 'academia' ? 'var(--hi2)' : 'var(--hi)')
                      : 'var(--ink3)',
                    boxShadow: mode === m ? '0 1px 3px rgba(0,0,0,.08)' : 'none',
                  }}
                >
                  {m}
                </button>
              </span>
            ))}
          </div>
        </li>

        <li>
          <a href={mode === 'academia' ? '/cv-academic.pdf' : '/cv-dev.pdf'}
             download
             target="_blank" rel="noopener noreferrer"
             className="flex items-center gap-1.5 text-[.7rem] font-medium tracking-wide px-3.5 py-1.5 rounded-sm no-underline transition-all"
             style={{ background: 'var(--ink)', color: '#fff', fontFamily: 'var(--font-sans)', borderRadius: '999px', padding: '.35rem 1rem' }}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 1v7M3 6l3 3 3-3M2 11h8"/>
            </svg>
            Resume
          </a>
        </li>
      </ul>
    </nav>
  )
}
