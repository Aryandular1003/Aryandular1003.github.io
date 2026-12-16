import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { fileByPath } from '../../data/files'
import { FileIcon } from '../FileExplorer/FileIcon'

interface Props {
  tabs: string[]
  activePath: string
  onSelect: (path: string) => void
  onClose: (path: string) => void
}

/**
 * Open files, rendered as a labelled navigation list. Each entry holds two
 * buttons (open and close), which is why this isn't an ARIA `tablist`: that
 * role only permits `tab` children. The active file is marked with aria-current.
 */
export function EditorTabs({ tabs, activePath, onSelect, onClose }: Props) {
  const activeRef = useRef<HTMLLIElement>(null)

  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }, [activePath])

  return (
    <nav aria-label="Open files" className="shrink-0 border-b border-line bg-sidebar">
      <ul className="flex overflow-x-auto [scrollbar-width:none]">
        {tabs.map((path) => {
          const file = fileByPath(path)
          if (!file) return null
          const active = path === activePath
          return (
            <li
              key={path}
              ref={active ? activeRef : undefined}
              className={`group relative flex shrink-0 items-center border-r border-line ${
                active ? 'bg-editor text-fg' : 'text-muted hover:bg-hover hover:text-fg'
              }`}
            >
              {active && <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 bg-accent" />}
              <button
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => onSelect(path)}
                className="flex items-center gap-2 py-2 pl-3.5 pr-1 font-mono text-[12.5px]"
              >
                <FileIcon kind={file.kind} size={14} />
                {file.name}
              </button>
              <button
                type="button"
                onClick={() => onClose(path)}
                aria-label={`Close ${file.name}`}
                className={`mr-1.5 grid h-5 w-5 place-items-center rounded text-faint transition-colors hover:bg-hover hover:text-fg ${
                  active ? 'opacity-100' : 'opacity-60 group-hover:opacity-100'
                }`}
              >
                <X size={13} aria-hidden />
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
