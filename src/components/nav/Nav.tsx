import { useMode } from '../../lib/ModeContext'
import type { Mode } from '../../lib/types'

const links = [
  { href: '#about',      label: 'about' },
  { href: '#research',   label: 'research' },
  { href: '#experience', label: 'experience' },
  { href: '#projects',   label: 'projects' },
  { href: '#writings',   label: 'writings' },
  { href: '#news',       label: 'news' },
]

export default function Nav() {
  const { mode, setMode } = useMode()

  return (
    <nav className="h-[56px] flex items-center justify-between px-10 sticky top-0 z-20 border-b border-[var(--rule)] backdrop-blur-sm"
         style={{ background: 'rgba(15,17,23,.96)' }}>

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
          <div className="flex items-center border border-[var(--rule)] rounded-sm overflow-hidden bg-[var(--bg2)]">
            {(['academia', 'industry'] as Mode[]).map((m, i) => (
              <span key={m} className="contents">
                {i === 1 && <div className="w-px h-4 bg-[var(--rule)]" />}
                <button
                  onClick={() => setMode(m)}
                  className={[
                    'text-[.65rem] tracking-widest lowercase px-3 py-1.5 border-none cursor-pointer font-mono transition-all',
                    mode === m
                      ? `bg-[var(--bg3)] shadow-sm ${m === 'academia' ? 'text-[var(--hi2)]' : 'text-[var(--hi)]'}`
                      : 'bg-transparent text-[var(--ink3)]',
                  ].join(' ')}
                >
                  {m}
                </button>
              </span>
            ))}
          </div>
        </li>

        <li>
          <a href={mode === 'academia' ? '/cv-academic.pdf' : '/cv-dev.pdf'}
             target="_blank" rel="noopener noreferrer"
             className="text-[.68rem] tracking-wide px-2.5 py-1.5 border border-[var(--rule)] rounded-sm text-[var(--ink)] bg-[var(--bg2)] no-underline transition-all hover:border-[var(--hi)] hover:text-[var(--hi)]">
            {mode === 'academia' ? 'cv — academic' : 'cv — dev'}
          </a>
        </li>
      </ul>
    </nav>
  )
}
