import { useRef, type KeyboardEvent } from 'react'
import { GitBranch, ScrollText, SquareTerminal, X } from 'lucide-react'
import { AUDIT_DATE, projects } from '../../data/projects'
import { github } from '../../data/github'
import type { Theme } from '../../hooks/useTheme'
import { Terminal } from './Terminal'

export type PanelTab = 'terminal' | 'output' | 'git'

interface Props {
  tab: PanelTab
  onTab: (t: PanelTab) => void
  onClose: () => void
  onNavigate: (path: string) => void
  theme: Theme
  setTheme: (t: Theme) => void
}

const tabs: { id: PanelTab; label: string; Icon: typeof SquareTerminal }[] = [
  { id: 'terminal', label: 'Terminal', Icon: SquareTerminal },
  { id: 'output', label: 'Output', Icon: ScrollText },
  { id: 'git', label: 'Git', Icon: GitBranch },
]

function Output() {
  const rows = [
    ['site', 'static React app: no server, no database, no runtime API calls'],
    ['projects', `${projects.length} repositories audited on ${AUDIT_DATE}`],
    ['live links', `${projects.filter((p) => p.liveUrl).length} deployment URL(s) found in repository config or GitHub About fields`],
    ['github data', `static snapshot, checked ${github.checkedAt}`],
    ['typing speeds', 'self-reported'],
    ['terminal', 'simulated interface; nothing is compiled'],
  ]
  return (
    <div className="code h-full overflow-y-auto px-4 py-3 text-[12.5px] leading-6">
      <p className="text-faint">// Static notes about where this site’s information comes from. This is not a build log.</p>
      {rows.map(([k, v]) => (
        <p key={k}>
          <span className="tok-keyword">{k.padEnd(14)}</span>
          <span className="text-muted">{v}</span>
        </p>
      ))}
    </div>
  )
}

function Git() {
  return (
    <div className="code h-full overflow-y-auto px-4 py-3 text-[12.5px] leading-6">
      <p className="text-faint">
        // Repository snapshot from the GitHub audit on {AUDIT_DATE}. This panel does not run git commands.
      </p>
      {github.repos.map((r) => (
        <p key={r.id}>
          <a href={r.url ?? undefined} target="_blank" rel="noopener noreferrer" className="tok-fn underline underline-offset-2">
            {r.name}
          </a>
          <span className="text-faint">{'  '}last updated {r.lastPush} · {r.visibility}</span>
        </p>
      ))}
    </div>
  )
}

export function BottomPanel({ tab, onTab, onClose, onNavigate, theme, setTheme }: Props) {
  const list = useRef<HTMLDivElement>(null)

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    const idx = tabs.findIndex((t) => t.id === tab)
    const next = tabs[(idx + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length]
    onTab(next.id)
    list.current?.querySelector<HTMLButtonElement>(`#panel-tab-${next.id}`)?.focus()
    e.preventDefault()
  }

  return (
    <section aria-label="Panel" className="flex h-full min-h-0 flex-col border-t border-line bg-editor">
      <div className="flex shrink-0 items-center justify-between border-b border-line bg-sidebar pr-2">
        <div ref={list} role="tablist" aria-label="Panel tabs" onKeyDown={onKeyDown} className="flex">
          {tabs.map(({ id, label, Icon }) => (
            <button
              key={id}
              id={`panel-tab-${id}`}
              role="tab"
              type="button"
              aria-selected={tab === id}
              aria-controls={`panel-${id}`}
              tabIndex={tab === id ? 0 : -1}
              onClick={() => onTab(id)}
              className={`relative flex items-center gap-1.5 px-3.5 py-2 font-mono text-[11.5px] uppercase tracking-wider transition-colors ${
                tab === id ? 'text-fg' : 'text-faint hover:text-fg'
              }`}
            >
              <Icon size={13} aria-hidden />
              {label}
              {tab === id && <span aria-hidden className="absolute inset-x-2 bottom-0 h-px bg-accent" />}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          {tab === 'terminal' && <span className="hidden font-mono text-[11px] text-faint sm:inline">simulated</span>}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            className="grid h-6 w-6 place-items-center rounded text-muted hover:bg-hover hover:text-fg"
          >
            <X size={14} aria-hidden />
          </button>
        </div>
      </div>
      <div className="min-h-0 flex-1">
        {/* The terminal stays mounted so its history survives tab switches. */}
        <div id="panel-terminal" role="tabpanel" aria-labelledby="panel-tab-terminal" hidden={tab !== 'terminal'} className="h-full">
          <Terminal onNavigate={onNavigate} theme={theme} setTheme={setTheme} />
        </div>
        <div id="panel-output" role="tabpanel" aria-labelledby="panel-tab-output" hidden={tab !== 'output'} className="h-full">
          <Output />
        </div>
        <div id="panel-git" role="tabpanel" aria-labelledby="panel-tab-git" hidden={tab !== 'git'} className="h-full">
          <Git />
        </div>
      </div>
    </section>
  )
}
