import logoG from '../../assets/images/LogoG.png'
import { cn } from '../../lib/cn.ts'

type LogoProps = {
  className?: string
  onClick?: () => void
}

export function Logo({ className, onClick }: LogoProps) {
  return (
    <a href="#inicio" onClick={onClick} className={cn('inline-flex items-center gap-2.5 rounded-full', className)}>
      <img src={logoG} alt="" width={48} height={46} className="logo-mark h-12 w-12 object-contain" />
      <span className="font-sora text-[1.15rem] font-semibold tracking-tight text-text">
        Gustavo<span className="text-accent">.Tech</span>
      </span>
    </a>
  )
}
