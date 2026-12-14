import type { ReactNode } from 'react'
import { cn } from '../../lib/cn.ts'

type SectionTitleProps = {
  eyebrow: string
  title: ReactNode
  subtitle?: string
  align?: 'center' | 'left'
  className?: string
}

export function SectionTitle({ eyebrow, title, subtitle, align = 'center', className }: SectionTitleProps) {
  const centered = align === 'center'

  return (
    <div className={cn(centered ? 'mx-auto max-w-3xl text-center' : 'max-w-xl text-left', className)}>
      <p
        className={cn(
          'mb-3 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent sm:text-xs',
          centered && 'justify-center',
        )}
      >
        {centered ? <span className="line-fade" aria-hidden="true" /> : null}
        <span>{eyebrow}</span>
        {centered ? <span className="line-fade-reverse" aria-hidden="true" /> : null}
      </p>
      <h2 className="text-balance font-sora text-3xl font-semibold leading-tight tracking-tight text-text sm:text-4xl">
        {title}
      </h2>
      {subtitle ? (
        <p className={cn('mt-3 text-sm leading-relaxed text-textMuted sm:text-base', centered && 'mx-auto max-w-2xl')}>
          {subtitle}
        </p>
      ) : null}
    </div>
  )
}
