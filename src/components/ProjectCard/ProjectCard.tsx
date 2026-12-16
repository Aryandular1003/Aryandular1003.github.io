import { ArrowUpRight, FolderGit2 } from 'lucide-react'
import type { Project } from '../../data/types'
import { Chip } from '../ui/Primitives'

interface Props {
  project: Project
  onOpen: (id: string) => void
}

const statusTone = (s: Project['status']) => (s === 'Active development' ? 'ok' : 'default')

/**
 * The card is one button that opens the details view; the GitHub / live links
 * sit outside it so there are no interactive elements nested inside a button.
 */
export function ProjectCard({ project, onOpen }: Props) {
  return (
    <article className="group relative flex flex-col rounded-xl border border-line bg-raised transition-colors hover:border-faint">
      <button
        type="button"
        onClick={() => onOpen(project.id)}
        className="flex flex-1 flex-col rounded-t-xl p-5 text-left"
        aria-label={`Open details for ${project.name}`}
      >
        <span className="flex items-start justify-between gap-3">
          <span className="font-mono text-[11.5px] text-faint">{project.repoName}</span>
          <Chip tone={statusTone(project.status)}>{project.status}</Chip>
        </span>
        <span className="mt-3 text-[17px] font-semibold leading-snug">{project.name}</span>
        <span className="mt-1.5 text-[14px] leading-6 text-muted">{project.tagline}</span>
        <span className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 5).map((t) => (
            <Chip key={t}>{t}</Chip>
          ))}
          {project.stack.length > 5 && <Chip>+{project.stack.length - 5}</Chip>}
        </span>
        <span className="mt-4 inline-flex items-center gap-1 font-mono text-[12px] text-muted transition-colors group-hover:text-fg">
          View details <ArrowUpRight size={13} aria-hidden />
        </span>
      </button>
      <div className="flex items-center gap-4 border-t border-line px-5 py-2.5 font-mono text-[12px]">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-muted hover:text-fg"
          >
            <FolderGit2 size={13} aria-hidden /> GitHub<span className="sr-only"> repository for {project.name}</span>
          </a>
        )}
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-muted hover:text-fg"
          >
            <ArrowUpRight size={13} aria-hidden /> Live demo<span className="sr-only"> of {project.name}</span>
          </a>
        ) : (
          <span className="text-faint">no live demo</span>
        )}
      </div>
    </article>
  )
}
