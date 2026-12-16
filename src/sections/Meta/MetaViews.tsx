import { ImageOff } from 'lucide-react'
import { CodeViewer } from '../../components/CodeViewer/CodeViewer'
import { SplitView } from '../../components/EditorLayout/SplitView'
import { Lens, PreviewFrame } from '../../components/ui/Primitives'
import { Reveal } from '../../components/ui/Reveal'
import { cargoToml, readmeMd } from '../../data/rustCode'

export function CargoView() {
  return (
    <div className="h-full bg-editor">
      <h1 className="sr-only">Cargo.toml — package manifest</h1>
      <CodeViewer source={cargoToml()} lang="toml" fileName="Cargo.toml" />
    </div>
  )
}

const shortcuts: [string, string][] = [
  ['Ctrl / ⌘ + P', 'Quick-open any file'],
  ['Ctrl / ⌘ + `', 'Show or hide the terminal panel'],
  ['Esc', 'Close the file drawer or quick-open'],
  ['↑ ↓ in the explorer', 'Move between files; Enter opens one'],
]

function ReadmePreview() {
  return (
    <PreviewFrame>
      <Reveal>
        <Lens>README.md · guide</Lens>
        <h1 className="text-3xl font-semibold tracking-tight">How this site works</h1>
        <p className="mt-3 max-w-[58ch] text-[15px] leading-7 text-muted">
          Each Rust file is a section of my portfolio. The code on one side is generated from the same data that fills the
          designed page on the other, so they always agree.
        </p>
        <Lens>
          <span className="mt-8 block">shortcuts</span>
        </Lens>
        <dl className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-raised">
          {shortcuts.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[11rem_1fr] gap-3 px-4 py-2.5 text-[14px] max-sm:grid-cols-1 max-sm:gap-0.5">
              <dt className="font-mono text-[12.5px] text-muted">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-[13.5px] leading-6 text-faint">
          The terminal at the bottom is a simulated interface for fun and quick navigation. It does not run a real shell
          or compile Rust.
        </p>
      </Reveal>
    </PreviewFrame>
  )
}

export function ReadmeView() {
  return <SplitView fileName="README.md" lang="markdown" source={readmeMd()} preview={<ReadmePreview />} previewLabel="Guide" />
}

export function AvatarView() {
  return (
    <div className="h-full overflow-y-auto bg-editor">
      <PreviewFrame>
        <h1 className="sr-only">avatar.png</h1>
        <Lens>assets/avatar.png</Lens>
        <div className="mt-2 flex aspect-square max-w-[16rem] flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-line bg-raised p-6 text-center">
          <ImageOff size={28} className="text-faint" aria-hidden />
          <p className="text-[14px] text-muted">No profile photo has been added yet.</p>
        </div>
        <p className="mt-4 max-w-[52ch] text-[13.5px] leading-6 text-faint">
          Drop a photo at <code className="font-mono text-fg">src/assets/avatar.png</code> and wire it into the profile page
          when you’re ready. Until then the site uses initials instead of a placeholder face.
        </p>
      </PreviewFrame>
    </div>
  )
}
