import { ArrowRight, FolderGit2, MessageSquare } from 'lucide-react'
import { SplitView } from '../../components/EditorLayout/SplitView'
import { useNav } from '../../components/EditorLayout/NavContext'
import { ActionButton, ActionLink, Chip, Lens, PreviewFrame } from '../../components/ui/Primitives'
import { Reveal } from '../../components/ui/Reveal'
import { mainRs } from '../../data/rustCode'
import { profile } from '../../data/profile'

function Preview() {
  const { navigate } = useNav()
  const facts: [string, string][] = [
    ['college', profile.collegeShort],
    ['branch', 'Computer Science & Engineering'],
    ['favorite_language', profile.favoriteLanguage],
    ['interests', 'DSA · Full-stack · AI/ML'],
  ]
  return (
    <PreviewFrame>
      <Reveal>
        <Lens>fn main() · welcome</Lens>
        <h1 className="text-[2.4rem] font-semibold leading-[1.1] tracking-tight sm:text-5xl">
          Hey, I’m <span className="whitespace-nowrap">Aryan Kumar<span className="caret ml-1" aria-hidden /></span>
        </h1>
        <p className="mt-4 font-mono text-[13.5px] leading-relaxed text-muted">{profile.headline}</p>
      </Reveal>

      <Reveal delay={0.08}>
        <p className="mt-6 max-w-[58ch] text-[15.5px] leading-7 text-fg/90">
          I’m a Computer Science and Engineering student at IIIT Bhopal. I enjoy solving programming problems, exploring
          computer science fundamentals, and building things that solve real-world problems. This portfolio is my
          codebase: every file is a part of me.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <ActionButton variant="primary" icon={<ArrowRight size={15} aria-hidden />} onClick={() => navigate('src/projects.rs')}>
            Explore Projects
          </ActionButton>
          <ActionLink href={profile.links.github} icon={<FolderGit2 size={15} aria-hidden />}>
            View GitHub
          </ActionLink>
          <ActionButton icon={<MessageSquare size={15} aria-hidden />} onClick={() => navigate('src/contact.rs')}>
            Connect With Me
          </ActionButton>
        </div>
      </Reveal>

      <Reveal delay={0.16}>
        <dl className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
          {facts.map(([k, v]) => (
            <div key={k} className="bg-raised px-4 py-3">
              <dt className="font-mono text-[11.5px] text-faint">{k}</dt>
              <dd className="mt-0.5 text-[14.5px]">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 flex flex-wrap gap-2" aria-label="Identity">
          {profile.identities.map((i) => (
            <Chip key={i}>{i}</Chip>
          ))}
        </div>
        <p className="mt-8 font-mono text-xs text-faint">
          Tip: pick a file in the explorer, press <kbd className="rounded border border-line px-1">Ctrl</kbd>+<kbd className="rounded border border-line px-1">P</kbd> to jump anywhere, or open the terminal below.
        </p>
      </Reveal>
    </PreviewFrame>
  )
}

export default function Welcome() {
  return <SplitView fileName="main.rs" lang="rust" source={mainRs()} typeIn preview={<Preview />} previewLabel="Welcome" />
}
