import { useCallback, useEffect, useState } from 'react'
import { DEFAULT_PATH, fileByPath } from '../data/files'

const KEY = 'aryan.dev:tabs'

function load(): string[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    if (Array.isArray(parsed)) {
      const valid = parsed.filter((p): p is string => typeof p === 'string' && !!fileByPath(p))
      if (valid.length) return valid
    }
  } catch {
    /* ignore corrupt or blocked storage */
  }
  return [DEFAULT_PATH]
}

/**
 * Open-editor tabs. The active file always has a tab, and the last remaining
 * tab can't be closed away (the editor never ends up empty).
 */
export function useTabs(activePath: string, activeValid: boolean, navigate: (path: string) => void) {
  const [tabs, setTabs] = useState<string[]>(load)

  useEffect(() => {
    if (activeValid && fileByPath(activePath)) {
      setTabs((prev) => (prev.includes(activePath) ? prev : [...prev, activePath]))
    }
  }, [activePath, activeValid])

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(tabs))
    } catch {
      /* storage may be blocked */
    }
  }, [tabs])

  const close = useCallback(
    (path: string) => {
      const idx = tabs.indexOf(path)
      if (idx === -1) return
      const next = tabs.filter((p) => p !== path)
      if (next.length === 0) {
        // Closing the only tab resets to the welcome file instead of leaving the editor empty.
        setTabs([DEFAULT_PATH])
        navigate(DEFAULT_PATH)
        return
      }
      setTabs(next)
      if (path === activePath) navigate(next[Math.min(idx, next.length - 1)])
    },
    [tabs, activePath, navigate],
  )

  return { tabs, close }
}
