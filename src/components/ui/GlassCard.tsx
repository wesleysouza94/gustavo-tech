import type { ReactNode } from 'react'
import { cn } from '../../lib/cn.ts'

type GlassCardProps = {
  children: ReactNode
  className?: string
  interactive?: boolean
}

export function GlassCard({ children, className, interactive = true }: GlassCardProps) {
  return <div className={cn('glass-card', interactive && 'is-interactive', className)}>{children}</div>
}
