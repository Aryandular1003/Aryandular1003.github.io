import { GraduationCap, MapPin } from 'lucide-react'
import { SplitView } from '../../components/EditorLayout/SplitView'
import { useNav } from '../../components/EditorLayout/NavContext'
import { Lens, PreviewFrame } from '../../components/ui/Primitives'
import { Reveal } from '../../components/ui/Reveal'
import { education } from '../../data/education'
import { educationRs } from '../../data/rustCode'

function Preview() {
  const { navigate } = useNav()
  const fields: [string, string][] = [
    ['institution', education.institution],
    ['degree', education.degree],
    ['branch', education.branch],
  ]
  return (
    <PreviewFrame>
      <Reveal>
        <Lens>struct Education · learning</Lens>
        <h1 className="text-3xl font-semibold tracking-tight">Education</h1>
      </Reveal>

      <Reveal delay={0.07}>
        <article className="mt-6 overflow-hidden rounded-xl border border-line bg-raised">
          <div className="flex items-start gap-4 border-b border-line p-5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-accent/40 bg-accent-soft text-accent">
              <GraduationCap size={22} aria-hidden />
            </span>
            <div>
              <h2 className="text-lg font-semibold leading-snug">{education.institution}</h2>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                <MapPin size={14} aria-hidden /> {education.country}
              </p>
            </div>
          </div>
          <dl className="divide-y divide-line">
            {fields.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[8rem_1fr] gap-3 px-5 py-3 text-[14.5px] max-sm:grid-cols-1 max-sm:gap-0.5">
                <dt className="font-mono text-[12px] leading-6 text-faint">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </article>
      </Reveal>

      <Reveal delay={0.14}>
        <p className="mt-6 max-w-[60ch] text-[15px] leading-7 text-muted">
          Alongside my degree I practise the fundamentals that matter most to me: data structures and algorithms,
          object-oriented programming and database management systems.{' '}
          <button
            type="button"
            onClick={() => navigate('src/skills.rs')}
            className="text-fg underline decoration-line underline-offset-4 hover:decoration-accent"
          >
            See my skills
          </button>
          .
        </p>
      </Reveal>
    </PreviewFrame>
  )
}

export default function Education() {
  return <SplitView fileName="education.rs" lang="rust" source={educationRs()} preview={<Preview />} previewLabel="Education" />
}
