import { useRef, useState, type KeyboardEvent } from 'react'
import { ChevronDown, ChevronRight, Folder, FolderOpen } from 'lucide-react'
import { tree } from '../../data/files'
import type { TreeNode } from '../../data/types'
import { FileIcon } from './FileIcon'

interface Props {
  activePath: string
  onOpen: (path: string) => void
}

const rowBase =
  'flex w-full items-center gap-1.5 rounded-md py-1 pr-2 text-left text-[13.5px] transition-colors hover:bg-hover focus-visible:bg-hover'

export function FileExplorer({ activePath, onOpen }: Props) {
  const [open, setOpen] = useState<Record<string, boolean>>({ root: true, src: true, assets: false, 'assets/projects': false })
  const container = useRef<HTMLDivElement>(null)

  const toggle = (key: string) => setOpen((o) => ({ ...o, [key]: !o[key] }))

  // Up / Down move focus through whatever rows are currently visible.
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp' && e.key !== 'Home' && e.key !== 'End') return
    const rows = Array.from(container.current?.querySelectorAll<HTMLButtonElement>('button[data-row]') ?? [])
    if (!rows.length) return
    const idx = rows.indexOf(document.activeElement as HTMLButtonElement)
    let next = idx
    if (e.key === 'ArrowDown') next = Math.min(rows.length - 1, idx + 1)
    if (e.key === 'ArrowUp') next = Math.max(0, idx - 1)
    if (e.key === 'Home') next = 0
    if (e.key === 'End') next = rows.length - 1
    e.preventDefault()
    rows[next]?.focus()
  }

  const renderNode = (node: TreeNode, depth: number): React.ReactNode => {
    const pad = { paddingLeft: `${depth * 14 + 8}px` }
    if (node.type === 'folder') {
      const isOpen = !!open[node.path]
      return (
        <li key={node.path} role="none">
          <button
            type="button"
            data-row
            role="treeitem"
            aria-expanded={isOpen}
            onClick={() => toggle(node.path)}
            className={`${rowBase} text-fg`}
            style={pad}
          >
            {isOpen ? <ChevronDown size={14} className="text-faint" aria-hidden /> : <ChevronRight size={14} className="text-faint" aria-hidden />}
            {isOpen ? <FolderOpen size={15} className="text-fn" aria-hidden /> : <Folder size={15} className="text-fn" aria-hidden />}
            <span>{node.name}/</span>
          </button>
          {isOpen && (
            <ul role="group">
              {node.children.length === 0 ? (
                <li role="none" className="py-1 font-mono text-[11.5px] italic text-faint" style={{ paddingLeft: `${(depth + 1) * 14 + 30}px` }}>
                  empty — no screenshots yet
                </li>
              ) : (
                node.children.map((c) => renderNode(c, depth + 1))
              )}
            </ul>
          )}
        </li>
      )
    }
    const active = node.file.path === activePath
    return (
      <li key={node.file.path} role="none">
        <button
          type="button"
          data-row
          role="treeitem"
          aria-current={active ? 'page' : undefined}
          title={node.file.blurb}
          onClick={() => onOpen(node.file.path)}
          className={`${rowBase} ${active ? 'bg-hover text-fg shadow-[inset_2px_0_0_var(--accent)]' : 'text-muted hover:text-fg'}`}
          style={{ paddingLeft: `${depth * 14 + 26}px` }}
        >
          <FileIcon kind={node.file.kind} />
          <span className="truncate">{node.file.name}</span>
        </button>
      </li>
    )
  }

  return (
    <nav aria-label="File explorer" className="flex h-full min-h-0 flex-col" ref={container} onKeyDown={onKeyDown}>
      <p className="px-4 pb-2 pt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-faint">Explorer</p>
      <ul role="tree" aria-label="aryan.dev project files" className="min-h-0 flex-1 overflow-y-auto px-2 pb-3">
        <li role="none">
          <button
            type="button"
            data-row
            role="treeitem"
            aria-expanded={!!open.root}
            onClick={() => toggle('root')}
            className={`${rowBase} font-mono text-[12.5px] font-semibold uppercase tracking-wide text-fg`}
            style={{ paddingLeft: '4px' }}
          >
            {open.root ? <ChevronDown size={14} className="text-faint" aria-hidden /> : <ChevronRight size={14} className="text-faint" aria-hidden />}
            ARYAN.DEV
          </button>
          {open.root && <ul role="group">{tree.map((n) => renderNode(n, 1))}</ul>}
        </li>
      </ul>
    </nav>
  )
}
