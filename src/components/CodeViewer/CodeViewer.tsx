import { useEffect, useMemo, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { useReducedMotionPref } from '../../hooks/useReducedMotion'
import { highlightLine, sliceTokens, type Lang, type Token } from './highlight'

interface Props {
  source: string
  lang: Lang
  fileName: string
  /** Types the code in quickly on first view. Click the code to skip. */
  typeIn?: boolean
}

function Line({ tokens, raw }: { tokens: Token[]; raw: string }) {
  const leading = raw.length - raw.trimStart().length
  const guides = Math.floor(leading / 4)
  const rest = leading - guides * 4
  return (
    <>
      {Array.from({ length: guides }, (_, i) => (
        <span key={i} className="indent-guide" aria-hidden />
      ))}
      {rest > 0 && <span>{' '.repeat(rest)}</span>}
      {tokens.map((t, i) => (
        <span key={i} className={t.type === 'plain' ? undefined : `tok-${t.type}`}>
          {i === 0 ? t.text.trimStart() : t.text}
        </span>
      ))}
    </>
  )
}

export function CodeViewer({ source, lang, fileName, typeIn = false }: Props) {
  const reduced = useReducedMotionPref()
  const lines = useMemo(() => source.replace(/\n$/, '').split('\n'), [source])
  const tokenized = useMemo(() => lines.map((l) => highlightLine(l, lang)), [lines, lang])
  const total = source.length
  const animate = typeIn && !reduced

  const [shown, setShown] = useState(animate ? 0 : total)
  const [copied, setCopied] = useState(false)
  const raf = useRef(0)

  useEffect(() => {
    if (!animate) {
      setShown(total)
      return
    }
    setShown(0)
    const duration = 900
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration)
      setShown(Math.floor(total * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [animate, total, source])

  const typing = animate && shown < total

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(source)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      /* clipboard can be unavailable (insecure context); fail silently */
    }
  }

  const gutter = String(lines.length).length

  // Work out how much of each line is visible while the typing effect runs.
  const rows: { idx: number; visible: number; caret: boolean }[] = []
  let offset = 0
  for (let idx = 0; idx < lines.length; idx++) {
    const remaining = shown - offset
    offset += lines[idx].length + 1
    if (typing && remaining < 0 && idx > 0) break
    const visible = Math.min(lines[idx].length, Math.max(0, remaining))
    rows.push({ idx, visible, caret: typing && remaining <= lines[idx].length })
    if (typing && remaining <= lines[idx].length) break
  }

  return (
    <div className="relative h-full">
      <button
        type="button"
        onClick={copy}
        className="absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-md border border-line bg-editor/90 px-2 py-1 font-mono text-[11px] text-muted transition-colors hover:text-fg"
        aria-label={`Copy ${fileName} source`}
      >
        {copied ? <Check size={12} aria-hidden /> : <Copy size={12} aria-hidden />}
        {copied ? 'copied' : 'copy'}
      </button>
      <div
        className="code h-full overflow-auto py-4"
        role="region"
        aria-label={`Source of ${fileName}`}
        tabIndex={0}
        onClick={() => typing && setShown(total)}
      >
        <div className="min-w-max pr-6">
          {rows.map(({ idx, visible, caret }) => {
            const raw = lines[idx]
            const shownTokens = visible >= raw.length ? tokenized[idx] : sliceTokens(tokenized[idx], visible)
            return (
              <div key={idx} className="flex">
                <span
                  aria-hidden
                  className="box-content shrink-0 select-none pl-4 pr-4 text-right text-faint"
                  style={{ width: `${gutter}ch` }}
                >
                  {idx + 1}
                </span>
                <span className="whitespace-pre">
                  <Line tokens={shownTokens} raw={raw.slice(0, visible)} />
                  {caret && <span className="caret" aria-hidden />}
                </span>
              </div>
            )
          })}
          {!typing && animate && (
            <div className="flex">
              <span aria-hidden className="box-content shrink-0 select-none pl-4 pr-4 text-right text-faint" style={{ width: `${gutter}ch` }}>
                {lines.length + 1}
              </span>
              <span className="whitespace-pre">
                <span className="caret" aria-hidden />
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
