import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { ALL_FILES } from '../../data/files'
import { profile } from '../../data/profile'
import { projects } from '../../data/projects'
import {
  cargoToml,
  contactRs,
  educationRs,
  githubRs,
  journeyRs,
  mainRs,
  metricsRs,
  profileRs,
  projectsRs,
  readmeMd,
  skillsRs,
} from '../../data/rustCode'
import type { Theme } from '../../hooks/useTheme'

interface Line {
  id: number
  kind: 'in' | 'out' | 'err' | 'sys'
  text: string
}

interface Props {
  onNavigate: (path: string) => void
  theme: Theme
  setTheme: (t: Theme) => void
}

const sources: Record<string, () => string> = {
  'src/main.rs': mainRs,
  'src/profile.rs': profileRs,
  'src/education.rs': educationRs,
  'src/skills.rs': skillsRs,
  'src/projects.rs': projectsRs,
  'src/github.rs': githubRs,
  'src/metrics.rs': metricsRs,
  'src/journey.rs': journeyRs,
  'src/contact.rs': contactRs,
  'Cargo.toml': cargoToml,
  'README.md': readmeMd,
}

const HELP = [
  'Available commands (all simulated):',
  '  help              show this list',
  '  whoami            who I am',
  '  ls                list files',
  '  open <file>       open a file, e.g. open projects',
  '  cat <file>        print the source of a file',
  '  projects          list my projects and repo links',
  '  github            my GitHub profile',
  '  contact           ways to reach me',
  '  theme [dark|light]  switch theme',
  '  cargo run         run the (pretend) build',
  '  clear             clear the terminal',
]

const URL_RE = /(https?:\/\/[^\s)]+)/g

function Linkified({ text }: { text: string }) {
  const parts = text.split(URL_RE)
  return (
    <>
      {parts.map((p, i) =>
        /^https?:\/\//.test(p) ? (
          <a key={i} href={p} target="_blank" rel="noopener noreferrer" className="text-fn underline underline-offset-2">
            {p}
          </a>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  )
}

const resolveFile = (arg: string) => {
  const q = arg.trim().toLowerCase().replace(/^\.?\//, '')
  if (!q) return undefined
  return (
    ALL_FILES.find((f) => f.path.toLowerCase() === q) ??
    ALL_FILES.find((f) => f.name.toLowerCase() === q) ??
    ALL_FILES.find((f) => f.name.toLowerCase().replace(/\.[^.]+$/, '') === q)
  )
}

export function Terminal({ onNavigate, theme, setTheme }: Props) {
  const nextId = useRef(1)
  const [lines, setLines] = useState<Line[]>([
    { id: 0, kind: 'sys', text: 'aryan.dev terminal — a simulated interface. It is not a real shell and nothing is compiled. Type "help".' },
  ])
  const [value, setValue] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [cursor, setCursor] = useState(-1)
  const [busy, setBusy] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const timers = useRef<number[]>([])

  const booted = useRef(false)
  useEffect(
    () => () => {
      timers.current.forEach((t) => window.clearTimeout(t))
      timers.current = []
      booted.current = false
      setBusy(false)
    },
    [],
  )
  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight })
  }, [lines])

  const add = (kind: Line['kind'], text: string) => setLines((l) => [...l, { id: nextId.current++, kind, text }])
  const addMany = (kind: Line['kind'], texts: string[]) => texts.forEach((t) => add(kind, t))

  const run = (raw: string) => {
    const cmd = raw.trim()
    add('in', cmd)
    if (!cmd) return
    const [name, ...rest] = cmd.split(/\s+/)
    const arg = rest.join(' ')

    switch (name.toLowerCase()) {
      case 'help':
        addMany('out', HELP)
        break
      case 'whoami':
        addMany('out', [`${profile.name}`, profile.headline])
        break
      case 'ls':
        addMany('out', ALL_FILES.map((f) => `${f.path.padEnd(20)} ${f.blurb}`))
        break
      case 'open': {
        const file = resolveFile(arg)
        if (!file) add('err', `open: no such file: ${arg || '(none given)'}. Try "ls".`)
        else {
          add('out', `opening ${file.path}`)
          onNavigate(file.path)
        }
        break
      }
      case 'cat': {
        const file = resolveFile(arg)
        const src = file && sources[file.path]
        if (!file) add('err', `cat: no such file: ${arg || '(none given)'}. Try "ls".`)
        else if (!src) add('err', `cat: ${file.path} is not a text source file`)
        else addMany('out', src().replace(/\n$/, '').split('\n'))
        break
      }
      case 'projects':
        addMany(
          'out',
          projects.flatMap((p) => [`${p.name}  [${p.status}]`, `  ${p.githubUrl}`, ...(p.liveUrl ? [`  live: ${p.liveUrl}`] : [])]),
        )
        break
      case 'github':
        add('out', profile.links.github)
        break
      case 'contact':
        addMany('out', [
          `linkedin  ${profile.links.linkedin}`,
          `github    ${profile.links.github}`,
          `email     ${profile.email ?? '(placeholder — not added yet)'}`,
        ])
        break
      case 'theme': {
        const t = arg.toLowerCase()
        if (t === 'dark' || t === 'light') {
          setTheme(t)
          add('out', `theme set to ${t}`)
        } else if (!t) {
          add('out', `current theme: ${theme}. Use "theme dark" or "theme light".`)
        } else add('err', `theme: unknown value "${arg}"`)
        break
      }
      case 'cargo':
        if (arg.toLowerCase() === 'run') {
          if (busy) {
            add('err', 'cargo: a run is already in progress, give it a second')
            break
          }
          setBusy(true)
          const script = [
            '[simulated] $ cargo run',
            'Starting aryan.dev...',
            'Loading developer profile...',
            `Projects loaded successfully (${projects.length}).`,
            'Welcome to my portfolio.',
          ]
          script.forEach((text, i) => {
            const t = window.setTimeout(() => {
              add('out', text)
              if (i === script.length - 1) setBusy(false)
            }, 350 * (i + 1))
            timers.current.push(t)
          })
        } else add('err', 'cargo: only "cargo run" is available here (and it is pretend)')
        break
      case 'clear':
        setLines([])
        break
      default:
        add('err', `command not found: ${name}. Type "help".`)
    }
  }

  // Play the pretend `cargo run` once when the terminal first appears.
  useEffect(() => {
    if (booted.current) return
    booted.current = true
    run('cargo run')
  }, [])

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (value.trim()) setHistory((h) => [...h, value])
    setCursor(-1)
    run(value)
    setValue('')
  }

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp' && history.length) {
      e.preventDefault()
      const next = cursor === -1 ? history.length - 1 : Math.max(0, cursor - 1)
      setCursor(next)
      setValue(history[next])
    } else if (e.key === 'ArrowDown' && cursor !== -1) {
      e.preventDefault()
      const next = cursor + 1
      if (next >= history.length) {
        setCursor(-1)
        setValue('')
      } else {
        setCursor(next)
        setValue(history[next])
      }
    }
  }

  return (
    <div
      ref={scroller}
      className="code h-full cursor-text overflow-y-auto px-4 py-3 text-[12.5px] leading-6"
      onClick={() => input.current?.focus()}
      role="log"
      aria-label="Simulated terminal output"
    >
      {lines.map((l) => (
        <div key={l.id} className={`whitespace-pre-wrap break-words ${l.kind === 'err' ? 'text-warn' : l.kind === 'sys' ? 'text-faint' : l.kind === 'in' ? 'text-fg' : 'text-muted'}`}>
          {l.kind === 'in' && <span className="mr-2 select-none text-accent">$</span>}
          <Linkified text={l.text} />
        </div>
      ))}
      <form onSubmit={submit} className="flex items-center">
        <label htmlFor="term-input" className="mr-2 select-none text-accent">
          $
        </label>
        <input
          id="term-input"
          ref={input}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKeyDown}
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          aria-label="Terminal command"
          placeholder='type "help"'
          className="min-w-0 flex-1 bg-transparent font-mono text-[12.5px] text-fg outline-none placeholder:text-faint"
        />
      </form>
    </div>
  )
}
