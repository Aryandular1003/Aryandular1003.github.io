import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { PanelBottom, Search, Menu, X } from 'lucide-react'
import pkg from '../../../package.json'
import { fileByPath } from '../../data/files'
import type { Route } from '../../hooks/useRoute'
import { useMediaQuery } from '../../hooks/useMedia'
import { useTabs } from '../../hooks/useTabs'
import type { Theme } from '../../hooks/useTheme'
import { EditorTabs } from '../EditorTabs/EditorTabs'
import { FileExplorer } from '../FileExplorer/FileExplorer'
import { BottomPanel, type PanelTab } from '../Terminal/BottomPanel'
import { ThemeToggle } from '../ThemeToggle/ThemeToggle'
import { EditorContent } from './EditorContent'
import { NavContext, type NavApi } from './NavContext'
import { QuickOpen } from './QuickOpen'

interface Props {
  route: Route
  navigate: (path: string, sub?: string | null) => void
  theme: Theme
  setTheme: (t: Theme) => void
  toggleTheme: () => void
}

const langLabel = { rust: 'Rust', toml: 'TOML', markdown: 'Markdown', image: 'Image' } as const

export function EditorLayout({ route, navigate, theme, setTheme, toggleTheme }: Props) {
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const isWide = useMediaQuery('(min-width: 1024px)')
  const [drawer, setDrawer] = useState(false)
  const [quick, setQuick] = useState(false)
  const [panelOpen, setPanelOpen] = useState(() => window.matchMedia('(min-width: 1024px) and (min-height: 760px)').matches)
  const [panelTab, setPanelTab] = useState<PanelTab>('terminal')
  const menuButton = useRef<HTMLButtonElement>(null)
  const drawerRef = useRef<HTMLDivElement>(null)

  const { tabs, close } = useTabs(route.path, route.valid, navigate)
  const file = route.valid ? fileByPath(route.path) : undefined

  const openPanel = useCallback((tab: PanelTab = 'terminal') => {
    setPanelTab(tab)
    setPanelOpen(true)
  }, [])

  const nav: NavApi = useMemo(() => ({ route, navigate, openPanel }), [route, navigate, openPanel])

  // Document title follows the active file.
  useEffect(() => {
    document.title = file ? `${file.name} — Aryan Kumar | aryan.dev` : 'File not found — aryan.dev'
  }, [file])

  // Leave the mobile drawer behind if the viewport grows into the desktop layout.
  useEffect(() => {
    if (isDesktop) setDrawer(false)
  }, [isDesktop])

  // Global shortcuts.
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey
      if (mod && e.key.toLowerCase() === 'p') {
        e.preventDefault()
        setQuick(true)
      } else if (mod && (e.key === '`' || e.key.toLowerCase() === 'j')) {
        e.preventDefault()
        setPanelOpen((o) => !o)
      } else if (e.key === 'Escape') {
        setDrawer(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Mobile drawer: move focus in, keep Tab inside, and hand focus back on close.
  useEffect(() => {
    if (!drawer) return
    const el = drawerRef.current
    el?.querySelector<HTMLElement>('button')?.focus()
    return () => menuButton.current?.focus()
  }, [drawer])

  const trapTab = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'Tab') return
    const items = Array.from(drawerRef.current?.querySelectorAll<HTMLElement>('button') ?? []).filter((b) => b.offsetParent !== null)
    if (!items.length) return
    const first = items[0]
    const last = items[items.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  const openFile = (path: string) => {
    navigate(path)
    setDrawer(false)
  }

  return (
    <NavContext.Provider value={nav}>
      <div className="flex h-full flex-col bg-bg text-fg">
        <a href="#main-editor" className="sr-only-focusable absolute left-2 top-2 z-[60] rounded bg-raised px-3 py-1.5 font-mono text-xs">
          Skip to content
        </a>

        {/* Title bar */}
        <header className="flex h-11 shrink-0 items-center gap-2 border-b border-line bg-sidebar px-2 sm:px-3">
          {!isDesktop && (
            <button
              ref={menuButton}
              type="button"
              onClick={() => setDrawer(true)}
              aria-label="Open file explorer"
              aria-expanded={drawer}
              className="grid h-8 w-8 place-items-center rounded-md text-muted hover:bg-hover hover:text-fg"
            >
              <Menu size={18} aria-hidden />
            </button>
          )}
          <span className="font-mono text-[13px] font-semibold tracking-tight">
            aryan<span className="text-accent">.dev</span>
          </span>
          <span className="mx-auto hidden truncate font-mono text-[12px] text-faint md:block" aria-hidden>
            aryan.dev — {route.valid ? route.path : 'not found'}
          </span>
          <div className="ml-auto flex items-center gap-1 md:ml-0">
            <button
              type="button"
              onClick={() => setQuick(true)}
              className="inline-flex items-center gap-2 rounded-md border border-line bg-raised px-2.5 py-1 font-mono text-[12px] text-muted hover:text-fg"
              aria-label="Quick open file"
            >
              <Search size={13} aria-hidden />
              <span className="hidden sm:inline">Go to file</span>
              <kbd className="hidden rounded border border-line px-1 text-[10.5px] text-faint lg:inline">Ctrl P</kbd>
            </button>
            <ThemeToggle theme={theme} onToggle={toggleTheme} className="h-8 w-8" />
          </div>
        </header>

        <div className="flex min-h-0 flex-1">
          {/* Desktop / tablet sidebar */}
          {isDesktop && (
            <aside className="w-52 shrink-0 border-r border-line bg-sidebar lg:w-64">
              <FileExplorer activePath={route.valid ? route.path : ''} onOpen={openFile} />
            </aside>
          )}

          <div className="flex min-w-0 flex-1 flex-col">
            <EditorTabs tabs={tabs} activePath={route.valid ? route.path : ''} onSelect={(p) => navigate(p)} onClose={close} />
            <main id="main-editor" tabIndex={-1} className="min-h-0 flex-1 bg-editor outline-none">
              <EditorContent route={route} />
            </main>
            {panelOpen && (
              <div className={isWide ? 'h-44 shrink-0' : 'h-[38%] max-h-60 shrink-0'}>
                <BottomPanel
                  tab={panelTab}
                  onTab={setPanelTab}
                  onClose={() => setPanelOpen(false)}
                  onNavigate={(p) => navigate(p)}
                  theme={theme}
                  setTheme={setTheme}
                />
              </div>
            )}
          </div>
        </div>

        {/* Status bar */}
        <footer className="flex h-7 shrink-0 items-center justify-between gap-3 border-t border-line bg-sidebar px-2 font-mono text-[11.5px] text-muted sm:px-3">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setPanelOpen((o) => !o)}
              aria-pressed={panelOpen}
              aria-label={panelOpen ? 'Hide panel' : 'Show panel'}
              className="inline-flex items-center gap-1.5 rounded px-1.5 py-0.5 hover:bg-hover hover:text-fg"
            >
              <PanelBottom size={13} aria-hidden />
              Terminal
            </button>
            <span className="hidden truncate text-faint sm:inline">{route.valid ? route.path : '404'}</span>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <span>{file ? langLabel[file.kind] : '—'}</span>
            <span className="hidden sm:inline">UTF-8</span>
            <span className="hidden text-faint md:inline">v{pkg.version}</span>
          </div>
        </footer>

        {/* Mobile drawer */}
        {!isDesktop && drawer && (
          <div className="fixed inset-0 z-40 flex" onKeyDown={trapTab}>
            <div
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="File explorer"
              className="flex h-full w-[82%] max-w-xs flex-col border-r border-line bg-sidebar shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-line px-3 py-2">
                <span className="font-mono text-[13px] font-semibold">Files</span>
                <button
                  type="button"
                  onClick={() => setDrawer(false)}
                  aria-label="Close file explorer"
                  className="grid h-8 w-8 place-items-center rounded-md text-muted hover:bg-hover hover:text-fg"
                >
                  <X size={18} aria-hidden />
                </button>
              </div>
              <div className="min-h-0 flex-1">
                <FileExplorer activePath={route.valid ? route.path : ''} onOpen={openFile} />
              </div>
            </div>
            <button type="button" tabIndex={-1} aria-label="Close file explorer" className="flex-1 bg-black/50" onClick={() => setDrawer(false)} />
          </div>
        )}

        {quick && <QuickOpen onClose={() => setQuick(false)} onOpen={(p) => navigate(p)} />}
      </div>
    </NavContext.Provider>
  )
}
