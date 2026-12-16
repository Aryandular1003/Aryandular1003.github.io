import { motion } from 'framer-motion'
import { SplitView } from '../../components/EditorLayout/SplitView'
import { Lens, PreviewFrame } from '../../components/ui/Primitives'
import { journey } from '../../data/journey'
import { journeyRs } from '../../data/rustCode'

function Preview() {
  return (
    <PreviewFrame>
      <Lens>fn journey() · the path so far</Lens>
      <h1 className="text-3xl font-semibold tracking-tight">My developer journey</h1>
      <p className="mt-2 max-w-[58ch] text-[15px] text-muted">
        Nine steps, in order. No dates, because the order matters more than the calendar.
      </p>

      <ol className="relative mt-8 space-y-1">
        <span aria-hidden className="absolute bottom-3 left-[17px] top-3 w-px bg-line" />
        {journey.map((stage, i) => {
          const last = i === journey.length - 1
          return (
            <motion.li
              key={stage.step}
              className="relative flex gap-4 py-2.5"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: Math.min(i * 0.04, 0.35) }}
            >
              <span
                aria-hidden
                className={`relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full border font-mono text-[12.5px] ${
                  last ? 'border-accent bg-accent-soft text-fg' : 'border-line bg-raised text-muted'
                }`}
              >
                {stage.step}
              </span>
              <div className="pt-0.5">
                <h2 className="text-[16px] font-semibold leading-6">
                  <span className="sr-only">Step {stage.step}: </span>
                  {stage.title}
                  {last && <span className="caret ml-2" aria-hidden />}
                </h2>
                <p className="mt-0.5 max-w-[56ch] text-[14.5px] leading-6 text-muted">{stage.detail}</p>
              </div>
            </motion.li>
          )
        })}
      </ol>
    </PreviewFrame>
  )
}

export default function Journey() {
  return <SplitView fileName="journey.rs" lang="rust" source={journeyRs()} preview={<Preview />} previewLabel="Timeline" />
}
