import { ArrowLeft, FolderGit2, ImageOff, Info, Rocket } from 'lucide-react'
import type { Project } from '../../data/types'
import { ActionLink, Chip, Lens, PreviewFrame } from '../ui/Primitives'
import { Reveal } from '../ui/Reveal'

interface Props {
  project: Project
  onBack: () => void
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <Lens>{label}</Lens>
      {children}
    </section>
  )
}

const bullets = (items: string[]) => (
  <ul className="space-y-2.5 text-[14.5px] leading-6 text-fg/90">
    {items.map((i) => (
      <li key={i} className="flex gap-3">
        <span aria-hidden className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
        <span>{i}</span>
      </li>
    ))}
  </ul>
)

export function ProjectDetails({ project: p, onBack }: Props) {
  return (
    <PreviewFrame>
      <Reveal>
        <button
          type="button"
          onClick={onBack}
          className="mb-5 inline-flex items-center gap-1.5 font-mono text-[12.5px] text-muted hover:text-fg"
        >
          <ArrowLeft size={14} aria-hidden /> all projects
        </button>
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[12px] text-faint">{p.repoName}</span>
          <Chip tone={p.status === 'Active development' ? 'ok' : 'default'}>{p.status}</Chip>
          {p.categories.map((c) => (
            <Chip key={c}>{c}</Chip>
          ))}
        </div>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">{p.name}</h1>
        <p className="mt-2 max-w-[60ch] text-[16px] leading-7 text-muted">{p.tagline}</p>

        <div className="mt-5 flex flex-wrap gap-3">
          {p.githubUrl && (
            <ActionLink href={p.githubUrl} variant="primary" icon={<FolderGit2 size={15} aria-hidden />}>
              GitHub repository
            </ActionLink>
          )}
          {p.liveUrl ? (
            <ActionLink href={p.liveUrl} icon={<Rocket size={15} aria-hidden />}>
              Live demo
            </ActionLink>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-md border border-dashed border-line px-3.5 py-2 font-mono text-[13px] text-faint">
              No live demo
            </span>
          )}
        </div>
        <p className="mt-2 font-mono text-[11.5px] text-faint">{p.liveNote}</p>
      </Reveal>

      <Reveal delay={0.06}>
        <Block label="overview">
          <p className="text-[15.5px] leading-7 text-fg/90">{p.description}</p>
        </Block>
        <Block label="problem it solves">
          <p className="text-[15.5px] leading-7 text-fg/90">{p.problem}</p>
        </Block>
        <Block label="features">{bullets(p.features)}</Block>
        <Block label="tech stack">
          <div className="flex flex-wrap gap-2">
            {p.stack.map((t) => (
              <Chip key={t}>{t}</Chip>
            ))}
          </div>
        </Block>
        <Block label="technical implementation">{bullets(p.implementation)}</Block>

        <Block label="screenshots">
          {p.screenshots.length ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {p.screenshots.map((src) => (
                <img key={src} src={src} alt={`${p.name} screenshot`} loading="lazy" className="rounded-lg border border-line" />
              ))}
            </div>
          ) : (
            <div className="flex items-center gap-3 rounded-lg border border-dashed border-line p-4 text-[13.5px] text-muted">
              <ImageOff size={18} className="shrink-0 text-faint" aria-hidden />
              No screenshots exist in this repository yet, so none are shown.
            </div>
          )}
        </Block>

        <Block label="development status">
          <p className="text-[14.5px] leading-6 text-fg/90">
            <strong className="font-semibold">{p.status}.</strong> {p.statusNote}
          </p>
          <p className="mt-1 font-mono text-[12px] text-faint">last repository update: {p.lastPush} · {p.visibility} repository</p>
        </Block>

        {p.caveats.length > 0 && (
          <Block label="good to know">
            <div className="rounded-lg border border-line bg-raised p-4">
              <div className="flex gap-3">
                <Info size={16} className="mt-1 shrink-0 text-faint" aria-hidden />
                <div className="text-[14px] leading-6 text-muted">{bullets(p.caveats)}</div>
              </div>
            </div>
          </Block>
        )}
      </Reveal>
    </PreviewFrame>
  )
}
