import { FileQuestion } from 'lucide-react'
import { useNav } from '../../components/EditorLayout/NavContext'
import { ActionButton, PreviewFrame } from '../../components/ui/Primitives'

export function NotFound({ path }: { path: string }) {
  const { navigate } = useNav()
  return (
    <div className="h-full overflow-y-auto bg-editor">
      <PreviewFrame>
        <p className="flex items-center gap-2 font-mono text-[13px] text-accent">
          <FileQuestion size={16} aria-hidden /> error[E0583]: file not found for module
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">404</h1>
        <p className="mt-3 max-w-[56ch] text-[15px] leading-7 text-muted">
          There’s no file at <code className="rounded bg-raised px-1.5 py-0.5 font-mono text-[13px] text-fg">{path || '/'}</code> in
          this codebase. It may have been renamed, or the link might be mistyped.
        </p>
        <pre className="code mt-5 overflow-x-auto rounded-lg border border-line bg-raised p-4 text-[12.5px] text-muted">
{`  --> src/main.rs
   |
 1 | mod ${path.split('/').pop()?.replace(/\.[^.]+$/, '') || 'unknown'};
   | ^^^^^^^^^^^^^^^^^ not found`}
        </pre>
        <div className="mt-6">
          <ActionButton variant="primary" onClick={() => navigate('src/main.rs')}>
            Back to main.rs
          </ActionButton>
        </div>
      </PreviewFrame>
    </div>
  )
}
