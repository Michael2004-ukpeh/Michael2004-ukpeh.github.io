import { createContext, useContext, useState, useEffect } from 'react'
import type { ReactNode } from 'react'
import type { Mode } from './types'

interface ModeCtx { mode: Mode; setMode: (m: Mode) => void }

const ModeContext = createContext<ModeCtx>({ mode: 'academia', setMode: () => {} })

function getInitialMode(): Mode {
  try {
    const params = new URLSearchParams(window.location.search)
    const p = params.get('mode')
    if (p === 'academia' || p === 'industry') return p
  } catch {}
  // Default based on hostname: GitHub Pages site → academia, localhost → industry (dev)
  // Can be overridden by ?mode= param at any time
  return 'academia'
}

export function ModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>(getInitialMode)

  // Keep URL in sync when mode changes (without full navigation)
  useEffect(() => {
    const url = new URL(window.location.href)
    url.searchParams.set('mode', mode)
    window.history.replaceState({}, '', url.toString())
  }, [mode])

  return <ModeContext.Provider value={{ mode, setMode }}>{children}</ModeContext.Provider>
}

export function useMode() { return useContext(ModeContext) }
