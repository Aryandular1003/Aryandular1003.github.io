import { FileCode2, FileText, Image as ImageIcon, Package } from 'lucide-react'
import type { FileKind } from '../../data/types'

/** Distinct, theme-aware colours per file type, like a real editor's icon set. */
export function FileIcon({ kind, size = 15 }: { kind: FileKind; size?: number }) {
  switch (kind) {
    case 'rust':
      return <FileCode2 size={size} className="shrink-0 text-accent" aria-hidden />
    case 'toml':
      return <Package size={size} className="shrink-0 text-ty" aria-hidden />
    case 'markdown':
      return <FileText size={size} className="shrink-0 text-fn" aria-hidden />
    case 'image':
      return <ImageIcon size={size} className="shrink-0 text-str" aria-hidden />
  }
}
