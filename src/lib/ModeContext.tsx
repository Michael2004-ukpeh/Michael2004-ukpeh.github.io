import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'
import type { Mode } from './types'

interface ModeCtx { mode: Mode; setMode: (m: Mode) => void }

const ModeContext = createContext<ModeCtx>({ mode: 'academia', setMode: () => {} })

export function ModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>('academia')
  return <ModeContext.Provider value={{ mode, setMode }}>{children}</ModeContext.Provider>
}

export function useMode() { return useContext(ModeContext) }
