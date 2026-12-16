import { useState } from 'react'
import { Binary, Code2, Database, Layout, Server, Wrench, type LucideIcon } from 'lucide-react'
import { SplitView } from '../../components/EditorLayout/SplitView'
import { Chip, Lens, PreviewFrame } from '../../components/ui/Primitives'
import { Reveal } from '../../components/ui/Reveal'
import { exploring, seenInRepos, skillCategories } from '../../data/skills'
import { skillsRs } from '../../data/rustCode'

const icons: Record<string, LucideIcon> = {
  programming: Code2,
  frontend: Layout,
  backend: Server,
  database: Database,
  tools: Wrench,
  cs: Binary,
}

const monogram = (name: string) => {
  const words = name.replace(/[^A-Za-z0-9+. ]/g, '').split(' ').filter(Boolean)
  if (words.length > 1) return (words[0][0] + words[1][0]).toUpperCase()
  return name.slice(0, 2)
}

function Preview() {
  const [active, setActive] = useState(skillCategories[0].id)
  const current = skillCategories.find((c) => c.id === active) ?? skillCategories[0]
  const Icon = icons[current.id]

  return (
    <PreviewFrame wide>
      <Reveal>
        <Lens>enum TechStack · skills</Lens>
        <h1 className="text-3xl font-semibold tracking-tight">Skills</h1>
        <p className="mt-2 max-w-[60ch] text-[15px] text-muted">
          Grouped by area, with no fabricated percentages. Select a variant to see what it contains.
        </p>
      </Reveal>

      <Reveal delay={0.06}>
        <div role="tablist" aria-label="Skill categories" className="mt-6 flex flex-wrap gap-2">
          {skillCategories.map((c) => {
            const on = c.id === active
            return (
              <button
                key={c.id}
                role="tab"
                type="button"
                id={`skill-tab-${c.id}`}
                aria-selected={on}
                aria-controls="skill-panel"
                onClick={() => setActive(c.id)}
                className={`rounded-md border px-3 py-1.5 font-mono text-[12.5px] transition-colors ${
                  on ? 'border-accent/60 bg-accent-soft text-fg' : 'border-line bg-raised text-muted hover:text-fg'
                }`}
              >
                <span className="text-faint">TechStack::</span>
                {c.variant}
              </button>
            )
          })}
        </div>

        <div id="skill-panel" role="tabpanel" aria-labelledby={`skill-tab-${current.id}`} className="mt-5 rounded-xl border border-line bg-raised p-5">
          <div className="flex items-start gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-line bg-editor text-accent">
              <Icon size={19} aria-hidden />
            </span>
            <div>
              <h2 className="text-lg font-semibold">{current.title}</h2>
              <p className="mt-0.5 max-w-[62ch] text-[14.5px] leading-6 text-muted">{current.blurb}</p>
            </div>
          </div>
          <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {current.items.map((item) => (
              <li key={item.name} className="flex items-start gap-3 rounded-lg border border-line bg-editor px-3 py-2.5">
                <span
                  aria-hidden
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-md font-mono text-[11px] font-semibold ${
                    item.name === 'Rust' ? 'bg-accent-soft text-accent' : 'bg-hover text-muted'
                  }`}
                >
                  {monogram(item.name)}
                </span>
                <span className="min-w-0">
                  <span className="block text-[14.5px] font-medium leading-6">
                    {item.name}
                    {item.name === 'Rust' && <span className="ml-2 align-middle"><Chip tone="accent">favourite</Chip></span>}
                  </span>
                  {item.note && <span className="block text-[13px] leading-5 text-muted">{item.note}</span>}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal delay={0.12}>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div>
            <Lens>currently exploring</Lens>
            <ul className="flex flex-wrap gap-2">
              {exploring.map((e) => (
                <li key={e}>
                  <Chip>{e}</Chip>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Lens>also seen in my repositories</Lens>
            <ul className="space-y-1.5 text-[13.5px] text-muted">
              {seenInRepos.map((s) => (
                <li key={s.name}>
                  <span className="text-fg">{s.name}</span> <span className="text-faint">· {s.repo}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </PreviewFrame>
  )
}

export default function Skills() {
  return <SplitView fileName="skills.rs" lang="rust" source={skillsRs()} preview={<Preview />} previewLabel="Skills" />
}
