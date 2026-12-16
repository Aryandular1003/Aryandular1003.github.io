import { ArrowUpRight, FolderGit2, UserRound } from 'lucide-react'
import { SplitView } from '../../components/EditorLayout/SplitView'
import { useNav } from '../../components/EditorLayout/NavContext'
import { ActionLink, Chip, Lens, PreviewFrame } from '../../components/ui/Primitives'
import { Reveal } from '../../components/ui/Reveal'
import { github } from '../../data/github'
import { githubRs } from '../../data/rustCode'

function Preview() {
  const { navigate } = useNav()
  return (
    <PreviewFrame wide>
      <Reveal>
        <Lens>pub fn profile() · github</Lens>
        <h1 className="text-3xl font-semibold tracking-tight">GitHub</h1>
        <div className="mt-5 flex flex-wrap items-center gap-4 rounded-xl border border-line bg-raised p-5">
          <span aria-hidden className="grid h-12 w-12 place-items-center rounded-full border border-line bg-editor text-muted">
            <UserRound size={22} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-mono text-[15px] font-medium">@{github.username}</p>
            <p className="text-[13.5px] text-muted">Aryan Kumar · {github.publicRepos} public repositories</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ActionLink href={github.profileUrl} variant="primary" icon={<UserRound size={15} aria-hidden />}>
              View GitHub Profile
            </ActionLink>
            <ActionLink href={github.repositoriesUrl} icon={<FolderGit2 size={15} aria-hidden />}>
              Explore Repositories
            </ActionLink>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.07}>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-line bg-raised p-5">
            <Lens>public repositories</Lens>
            <p className="font-mono text-4xl font-semibold">{github.publicRepos}</p>
            <p className="mt-2 font-mono text-[11.5px] leading-5 text-faint">
              Source: {github.source}. Checked {github.checkedAt}. Static snapshot, not a live counter.
            </p>
          </div>
          <div className="rounded-xl border border-line bg-raised p-5">
            <Lens>languages across repositories</Lens>
            <div className="flex flex-wrap gap-2">
              {github.languages.map((l) => (
                <Chip key={l}>{l}</Chip>
              ))}
            </div>
            <p className="mt-3 font-mono text-[11.5px] leading-5 text-faint">{github.languageSource}.</p>
          </div>
        </div>

        <div className="mt-8">
          <Lens>selected repositories</Lens>
          <ul className="divide-y divide-line overflow-hidden rounded-xl border border-line">
            {github.repos.map((r) => (
              <li key={r.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 bg-raised px-4 py-3.5">
                <div className="min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => navigate('src/projects.rs', r.id)}
                    className="font-mono text-[14px] font-medium hover:text-accent"
                    aria-label={`Open project details for ${r.name}`}
                  >
                    {r.name}
                  </button>
                  <p className="mt-0.5 font-mono text-[11.5px] text-faint">
                    {r.visibility} · updated {r.lastPush}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {r.languages.map((l) => (
                    <Chip key={l}>{l}</Chip>
                  ))}
                </div>
                {r.url && (
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[12.5px] text-muted hover:text-fg"
                  >
                    repo <ArrowUpRight size={13} aria-hidden />
                    <span className="sr-only"> {r.name} on GitHub</span>
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-6 text-[13.5px] leading-6 text-muted">
          Contribution activity isn’t shown here because the connected integration can’t provide verified figures, and I’d
          rather leave a number out than guess it.
        </p>
      </Reveal>
    </PreviewFrame>
  )
}

export default function GitHub() {
  return <SplitView fileName="github.rs" lang="rust" source={githubRs()} preview={<Preview />} previewLabel="GitHub" />
}
