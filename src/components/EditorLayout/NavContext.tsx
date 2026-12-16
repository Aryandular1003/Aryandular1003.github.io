import { createContext, useContext } from 'react'
import type { Route } from '../../hooks/useRoute'

export interface NavApi {
  route: Route
  /** Open a file (and optionally a detail segment such as a project id). */
  navigate: (path: string, sub?: string | null) => void
  openPanel: (tab?: 'terminal' | 'output' | 'git') => void
}

export const NavContext = createContext<NavApi | null>(null)

export function useNav(): NavApi {
  const ctx = useContext(NavContext)
  if (!ctx) throw new Error('useNav must be used inside <EditorLayout>')
  return ctx
}
