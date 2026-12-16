import { useState, type ReactNode } from 'react'
import { Code2, Eye } from 'lucide-react'
import { CodeViewer } from '../CodeViewer/CodeViewer'
import type { Lang } from '../CodeViewer/highlight'
import { useElementWidth } from '../../hooks/useMedia'

interface Props {
  source: string
  lang: Lang
  fileName: string
  preview: ReactNode
  typeIn?: boolean
  previewLabel?: string
}

/** Width of the editor area at which source and preview sit side by side. */
const SIDE_BY_SIDE = 940

/**
 * A code editor on one side and a designed "preview" of the same file on the
 * other, like VS Code's side-by-side preview. When the area is too narrow the
 * two share space through a Preview / Source switch instead of shrinking.
 */
export function SplitView({ source, lang, fileName, preview, typeIn, previewLabel = 'Preview' }: Props) {
  const { ref, width } = useElementWidth<HTMLDivElement>()
  const [mode, setMode] = useState<'preview' | 'source'>('preview')
  const sideBySide = width >= SIDE_BY_SIDE

  return (
    <div ref={ref} className="flex h-full min-h-0 flex-col">
      {width > 0 && !sideBySide && (
        <div role="tablist" aria-label="Editor view" className="flex shrink-0 gap-1 border-b border-line bg-sidebar px-3 py-1.5">
          {(
            [
              ['preview', previewLabel, Eye],
              ['source', 'Source', Code2],
            ] as const
          ).map(([id, label, Icon]) => (
            <button
              key={id}
              role="tab"
              type="button"
              aria-selected={mode === id}
              onClick={() => setMode(id)}
              className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 font-mono text-xs transition-colors ${
                mode === id ? 'bg-hover text-fg' : 'text-muted hover:text-fg'
              }`}
            >
              <Icon size={13} aria-hidden />
              {label}
            </button>
          ))}
        </div>
      )}

      <div className="flex min-h-0 flex-1">
        {(sideBySide || mode === 'source') && width > 0 && (
          <section
            aria-label={`${fileName} source`}
            className={`min-h-0 bg-editor ${sideBySide ? 'w-[44%] min-w-[380px] max-w-[560px] shrink-0 border-r border-line' : 'w-full'}`}
          >
            <CodeViewer source={source} lang={lang} fileName={fileName} typeIn={typeIn} />
          </section>
        )}
        {(sideBySide || mode === 'preview') && width > 0 && (
          <section
            aria-label={`${fileName} ${previewLabel.toLowerCase()}`}
            tabIndex={0}
            className="texture min-h-0 min-w-0 flex-1 overflow-y-auto bg-editor"
          >
            {preview}
          </section>
        )}
      </div>
    </div>
  )
}
