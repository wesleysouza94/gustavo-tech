import type { ReactNode } from 'react'

type GradientTextProps = {
  children: ReactNode
}

export function GradientText({ children }: GradientTextProps) {
  return <span className="gradient-text font-black">{children}</span>
}
