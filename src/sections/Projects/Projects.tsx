import { useMemo, useState } from 'react'
import { FolderGit2 } from 'lucide-react'
import { SplitView } from '../../components/EditorLayout/SplitView'
import { useNav } from '../../components/EditorLayout/NavContext'
import { ProjectCard } from '../../components/ProjectCard/ProjectCard'
import { ProjectDetails } from '../../components/ProjectDetails/ProjectDetails'
import { ActionLink, Lens, PreviewFrame } from '../../components/ui/Primitives'
import { Reveal } from '../../components/ui/Reveal'
import { AUDIT_DATE, getProject, projectFilters, projects, type ProjectFilter } from '../../data/projects'
import { profile } from '../../data/profile'
import { projectDetailRs, projectsRs } from '../../data/rustCode'
import { NotFound } from '../Meta/NotFound'

function List() {
  const { navigate } = useNav()
  const [filter, setFilter] = useState<ProjectFilter>('All')

  const counts = useMemo(
    () =>
      Object.fromEntries(
        projectFilters.map((f) => [f, f === 'All' ? projects.length : projects.filter((p) => p.categories.includes(f)).length]),
      ) as Record<ProjectFilter, number>,
    [],
  )
  const shown = projects.filter((p) => filter === 'All' || p.categories.includes(filter))

  return (
    <PreviewFrame wide>
      <Reveal>
        <Lens>pub fn all() · projects</Lens>
        <h1 className="text-3xl font-semibold tracking-tight">Projects</h1>
        <p className="mt-2 max-w-[62ch] text-[15px] leading-7 text-muted">
          Built from an audit of my public GitHub repositories on {AUDIT_DATE}. Descriptions come from the code and READMEs,
          and live links appear only where a deployment URL exists.
        </p>
      </Reveal>

      <Reveal delay={0.06}>
        <div role="group" aria-label="Filter projects" className="mt-6 flex flex-wrap gap-2">
          {projectFilters
            .filter((f) => counts[f] > 0)
            .map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`rounded-md border px-3 py-1.5 font-mono text-[12.5px] transition-colors ${
                  filter === f ? 'border-accent/60 bg-accent-soft text-fg' : 'border-line bg-raised text-muted hover:text-fg'
                }`}
              >
                {f} <span className="text-faint">{counts[f]}</span>
              </button>
            ))}
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2" aria-live="polite">
          {shown.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={(id) => navigate('src/projects.rs', id)} />
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 rounded-xl border border-dashed border-line p-4">
          <p className="min-w-[14rem] flex-1 text-[14px] text-muted">
            These are all of my public repositories at the time of the audit. GitHub always has the current list.
          </p>
          <ActionLink href={`${profile.links.github}?tab=repositories`} icon={<FolderGit2 size={15} aria-hidden />}>
            All repositories
          </ActionLink>
        </div>
      </Reveal>
    </PreviewFrame>
  )
}

export default function Projects() {
  const { route, navigate } = useNav()
  const project = route.sub ? getProject(route.sub) : undefined

  if (route.sub && !project) return <NotFound path={`${route.path}/${route.sub}`} />

  return (
    <SplitView
      fileName="projects.rs"
      lang="rust"
      source={project ? projectDetailRs(project) : projectsRs()}
      previewLabel={project ? project.name : 'Projects'}
      preview={project ? <ProjectDetails project={project} onBack={() => navigate('src/projects.rs')} /> : <List />}
    />
  )
}
