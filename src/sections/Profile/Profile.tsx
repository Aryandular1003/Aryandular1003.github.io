import { SplitView } from '../../components/EditorLayout/SplitView'
import { Chip, ExternalLink, Lens, PreviewFrame } from '../../components/ui/Primitives'
import { Reveal } from '../../components/ui/Reveal'
import { profile } from '../../data/profile'
import { profileRs } from '../../data/rustCode'

function Preview() {
  const rows: [string, string][] = [
    ['name', profile.name],
    ['college', profile.college],
    ['branch', profile.branch],
    ['country', profile.country],
    ['favorite_language', profile.favoriteLanguage],
  ]
  return (
    <PreviewFrame>
      <Reveal>
        <Lens>impl Developer · about me</Lens>
        <div className="flex items-center gap-4">
          <div
            aria-hidden
            className="grid h-16 w-16 shrink-0 place-items-center rounded-xl border border-accent/40 bg-accent-soft font-mono text-xl font-semibold"
          >
            AK
          </div>
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">{profile.name}</h1>
            <p className="font-mono text-[13px] text-muted">{profile.collegeShort} · {profile.country}</p>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.07}>
        <div className="mt-7 space-y-4 text-[15.5px] leading-7 text-fg/90">
          {profile.intro.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.14}>
        <dl className="mt-8 divide-y divide-line overflow-hidden rounded-lg border border-line bg-raised">
          {rows.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[9.5rem_1fr] gap-3 px-4 py-2.5 text-[14px] max-sm:grid-cols-1 max-sm:gap-0.5">
              <dt className="font-mono text-[12px] leading-6 text-faint">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8">
          <Lens>identity</Lens>
          <div className="flex flex-wrap gap-2">
            {profile.identities.map((i) => (
              <Chip key={i} tone={i === 'Rust Enthusiast' ? 'accent' : 'default'}>
                {i}
              </Chip>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <Lens>interests</Lens>
          <div className="flex flex-wrap gap-2">
            {profile.interests.map((i) => (
              <Chip key={i}>{i}</Chip>
            ))}
          </div>
        </div>

        <p className="mt-8 text-sm text-muted">
          Find me on{' '}
          <ExternalLink href={profile.links.github} className="text-fg underline decoration-line underline-offset-4 hover:decoration-accent">
            GitHub
          </ExternalLink>{' '}
          and{' '}
          <ExternalLink href={profile.links.linkedin} className="text-fg underline decoration-line underline-offset-4 hover:decoration-accent">
            LinkedIn
          </ExternalLink>
          .
        </p>
      </Reveal>
    </PreviewFrame>
  )
}

export default function Profile() {
  return <SplitView fileName="profile.rs" lang="rust" source={profileRs()} preview={<Preview />} previewLabel="Profile" />
}
