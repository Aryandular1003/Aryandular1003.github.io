import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'

/** External links always open safely in a new tab. */
export function ExternalLink({
  href,
  children,
  className = '',
  showIcon = true,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; showIcon?: boolean }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...rest}>
      {children}
      {showIcon && <ArrowUpRight size={14} className="ml-1 inline-block align-[-2px]" aria-hidden />}
    </a>
  )
}

const actionBase =
  'group inline-flex items-center gap-2 rounded-md border px-3.5 py-2 font-mono text-[13px] font-medium shadow-sm transition-[color,background-color,border-color,box-shadow,transform] hover:-translate-y-px hover:shadow-md active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:shadow-sm'

const actionVariants = {
  primary: 'border-accent/50 bg-accent-soft text-fg hover:border-accent',
  ghost: 'border-line bg-raised text-fg hover:border-faint',
} as const

type Variant = keyof typeof actionVariants

export function ActionButton({
  variant = 'ghost',
  icon,
  children,
  className = '',
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; icon?: ReactNode }) {
  return (
    <button type="button" className={`${actionBase} ${actionVariants[variant]} ${className}`} {...rest}>
      {icon && <span className="text-accent">{icon}</span>}
      {children}
    </button>
  )
}

export function ActionLink({
  variant = 'ghost',
  icon,
  href,
  children,
  external = true,
  className = '',
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; variant?: Variant; icon?: ReactNode; external?: boolean }) {
  const ext = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  return (
    <a href={href} className={`${actionBase} ${actionVariants[variant]} ${className}`} {...ext} {...rest}>
      {icon && <span className="text-accent">{icon}</span>}
      {children}
      {external && <ArrowUpRight size={14} className="opacity-60 transition-transform group-hover:-translate-y-px group-hover:translate-x-px" aria-hidden />}
    </a>
  )
}

export function Chip({ children, tone = 'default' }: { children: ReactNode; tone?: 'default' | 'accent' | 'ok' | 'warn' }) {
  const tones = {
    default: 'border-line bg-raised text-muted',
    accent: 'border-accent/40 bg-accent-soft text-fg',
    ok: 'border-ok/40 text-ok',
    warn: 'border-warn/40 text-warn',
  }
  return (
    <span className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-[11.5px] leading-5 ${tones[tone]}`}>
      {children}
    </span>
  )
}

/** Small mono label above a block, like an editor "code lens". */
export function Lens({ children }: { children: ReactNode }) {
  return <p className="mb-2 font-mono text-[11.5px] uppercase tracking-[0.14em] text-faint">{children}</p>
}

export function PreviewFrame({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return <div className={`mx-auto w-full px-5 py-6 sm:px-8 sm:py-8 ${wide ? 'max-w-5xl' : 'max-w-3xl'}`}>{children}</div>
}
