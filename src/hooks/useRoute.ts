import { useCallback, useSyncExternalStore } from 'react'
import { ALL_FILES, DEFAULT_PATH } from '../data/files'

export interface Route {
  /** Matches a known file path, e.g. `src/projects.rs`, or the raw path if unknown. */
  path: string
  /** Optional detail segment, e.g. a project id. */
  sub: string | null
  /** False when the hash does not point at a known file (renders the 404 view). */
  valid: boolean
}

const subscribe = (cb: () => void) => {
  window.addEventListener('hashchange', cb)
  return () => window.removeEventListener('hashchange', cb)
}
const getHash = () => window.location.hash

export function parseHash(hash: string): Route {
  const raw = hash.replace(/^#\/?/, '').replace(/\/+$/, '')
  if (raw === '') return { path: DEFAULT_PATH, sub: null, valid: true }
  const decoded = decodeURIComponent(raw)
  const file = ALL_FILES.find((f) => decoded === f.path || decoded.startsWith(f.path + '/'))
  if (!file) return { path: decoded, sub: null, valid: false }
  const sub = decoded.length > file.path.length ? decoded.slice(file.path.length + 1) : null
  return { path: file.path, sub, valid: true }
}

export const toHash = (path: string, sub?: string | null) => `#/${path}${sub ? `/${sub}` : ''}`

export function useRoute() {
  const hash = useSyncExternalStore(subscribe, getHash, () => '')
  const route = parseHash(hash)
  const navigate = useCallback((path: string, sub?: string | null) => {
    const next = toHash(path, sub)
    if (window.location.hash === next) return
    window.location.hash = next
  }, [])
  return { route, navigate }
}
