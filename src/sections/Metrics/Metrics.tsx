import { Gauge, Keyboard, Target } from 'lucide-react'
import { SplitView } from '../../components/EditorLayout/SplitView'
import { Chip, Lens, PreviewFrame } from '../../components/ui/Primitives'
import { Reveal } from '../../components/ui/Reveal'
import { github } from '../../data/github'
import { metrics } from '../../data/profile'
import { metricsRs } from '../../data/rustCode'

function Stat({ label, value, unit, sub }: { label: string; value: string | number; unit?: string; sub?: string }) {
  return (
    <div className="rounded-xl border border-line bg-raised p-5">
      <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-faint">{label}</p>
      <p className="mt-2 font-mono text-4xl font-semibold leading-none">
        {value}
        {unit && <span className="ml-1.5 text-base font-medium text-muted">{unit}</span>}
      </p>
      {sub && <p className="mt-2 text-[13px] text-muted">{sub}</p>}
    </div>
  )
}

function Preview() {
  const typical = (metrics.typingSpeedWpm / metrics.personalBestWpm) * 100
  return (
    <PreviewFrame wide>
      <Reveal>
        <Lens>const METRICS · developer metrics</Lens>
        <h1 className="text-3xl font-semibold tracking-tight">Developer Metrics</h1>
        <p className="mt-2 flex flex-wrap items-center gap-2 text-[14.5px] text-muted">
          Typing speeds are personal figures, not independently verified certifications.
          <Chip tone="warn">self-reported</Chip>
        </p>
      </Reveal>

      <Reveal delay={0.06}>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Stat label="Typing speed" value={metrics.typingSpeedWpm} unit="WPM" sub="My usual speed." />
          <Stat label="Personal best" value={metrics.personalBestWpm} unit="WPM" sub="My highest recorded speed." />
        </div>

        <figure className="mt-4 rounded-xl border border-line bg-raised p-5" aria-label="Typical speed compared with personal best">
          <div className="flex items-center justify-between font-mono text-[12px] text-muted">
            <span>typical {metrics.typingSpeedWpm}</span>
            <span>best {metrics.personalBestWpm}</span>
          </div>
          <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-hover" role="img" aria-label={`${metrics.typingSpeedWpm} out of ${metrics.personalBestWpm} words per minute`}>
            <div className="h-full rounded-full bg-accent" style={{ width: `${typical}%` }} />
          </div>
        </figure>

        <div className="mt-6 overflow-hidden rounded-xl border border-line font-mono text-[13px]">
          <div className="flex items-center gap-2 border-b border-line bg-sidebar px-4 py-2 text-[11.5px] uppercase tracking-[0.14em] text-faint">
            <Gauge size={13} aria-hidden /> status
          </div>
          <dl className="divide-y divide-line bg-raised">
            {[
              ['favorite_language', metrics.favoriteLanguage],
              ['institution', metrics.institution],
              ['main_interests', metrics.interests.join(' · ')],
              ['development_focus', metrics.focus],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[11.5rem_1fr] gap-3 px-4 py-2.5 max-sm:grid-cols-1 max-sm:gap-0.5">
                <dt className="text-faint">{k}</dt>
                <dd className="font-sans text-[14.5px]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>

      <Reveal delay={0.12}>
        <div className="mt-8 rounded-xl border border-dashed border-line p-5">
          <p className="flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.14em] text-faint">
            <Target size={13} aria-hidden /> live data, shown separately
          </p>
          <p className="mt-2 text-[14.5px] text-muted">
            <span className="font-mono text-fg">{github.publicRepos}</span> public GitHub repositories
            <span className="text-faint"> · source: {github.source} · checked {github.checkedAt}</span>
          </p>
          <p className="mt-2 flex items-center gap-2 text-[13px] text-faint">
            <Keyboard size={14} aria-hidden /> No other numbers are shown, because I don’t want to invent any.
          </p>
        </div>
      </Reveal>
    </PreviewFrame>
  )
}

export default function Metrics() {
  return <SplitView fileName="metrics.rs" lang="rust" source={metricsRs()} preview={<Preview />} previewLabel="Metrics" />
}
