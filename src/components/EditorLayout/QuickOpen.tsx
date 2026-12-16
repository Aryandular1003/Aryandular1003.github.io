import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { Search } from 'lucide-react'
import { ALL_FILES } from '../../data/files'
import { FileIcon } from '../FileExplorer/FileIcon'

interface Props {
  onClose: () => void
  onOpen: (path: string) => void
}

export function QuickOpen({ onClose, onOpen }: Props) {
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => input.current?.focus(), [])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return ALL_FILES
    return ALL_FILES.filter((f) => f.path.toLowerCase().includes(q) || f.blurb.toLowerCase().includes(q))
  }, [query])

  const choose = (path: string) => {
    onOpen(path)
    onClose()
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setIndex((i) => Math.min(results.length - 1, i + 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setIndex((i) => Math.max(0, i - 1))
    } else if (e.key === 'Enter' && results[index]) {
      e.preventDefault()
      choose(results[index].path)
    } else if (e.key === 'Escape') {
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-[12vh]" onMouseDown={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Quick open"
        className="w-full max-w-lg overflow-hidden rounded-xl border border-line bg-sidebar shadow-2xl"
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={onKeyDown}
      >
        <div className="flex items-center gap-2 border-b border-line px-4">
          <Search size={15} className="text-faint" aria-hidden />
          <input
            ref={input}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setIndex(0)
            }}
            placeholder="Go to file…"
            aria-label="Search files"
            role="combobox"
            aria-expanded="true"
            aria-controls="quick-open-list"
            aria-activedescendant={results[index] ? `qo-${index}` : undefined}
            className="w-full bg-transparent py-3 font-mono text-[13.5px] outline-none placeholder:text-faint"
          />
        </div>
        <ul id="quick-open-list" role="listbox" className="max-h-72 overflow-y-auto p-1.5">
          {results.length === 0 && <li className="px-3 py-3 font-mono text-[13px] text-faint">No matching files</li>}
          {results.map((f, i) => (
            <li key={f.path} role="option" id={`qo-${i}`} aria-selected={i === index}>
              <button
                type="button"
                tabIndex={-1}
                onMouseEnter={() => setIndex(i)}
                onClick={() => choose(f.path)}
                className={`flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-left ${i === index ? 'bg-hover' : ''}`}
              >
                <FileIcon kind={f.kind} />
                <span className="font-mono text-[13px]">{f.path}</span>
                <span className="ml-auto hidden truncate pl-3 text-[12.5px] text-faint sm:block">{f.blurb}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
