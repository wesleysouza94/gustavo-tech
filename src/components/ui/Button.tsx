import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn.ts'

type Shared = {
  variant: 'whatsapp' | 'outline'
  tone?: 'accent' | 'whatsapp'
  iconLeft?: ReactNode
  iconRight?: ReactNode
  className?: string
  children: ReactNode
}

type ButtonAsAnchor = Shared &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'className'> & {
    href: string
  }

type ButtonAsButton = Shared &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> & {
    href?: undefined
  }

type ButtonProps = ButtonAsAnchor | ButtonAsButton

function ButtonContent({
  iconLeft,
  iconRight,
  children,
}: {
  iconLeft?: ReactNode
  iconRight?: ReactNode
  children: ReactNode
}) {
  return (
    <>
      <span className="btn-fill" aria-hidden="true" />
      <span className="btn-label">
        {iconLeft}
        <span>{children}</span>
        {iconRight ? <span className="btn-arrow">{iconRight}</span> : null}
      </span>
    </>
  )
}

const sharedKeys = new Set(['variant', 'tone', 'iconLeft', 'iconRight', 'className', 'children'])

function domProps(props: ButtonProps) {
  return Object.fromEntries(Object.entries(props).filter(([key]) => !sharedKeys.has(key)))
}

export function Button(props: ButtonProps) {
  const { variant, tone = 'accent', iconLeft, iconRight, className, children } = props
  const classes = cn('btn', variant === 'whatsapp' ? 'btn-whatsapp' : 'btn-outline', className)
  const content = (
    <ButtonContent iconLeft={iconLeft} iconRight={iconRight}>
      {children}
    </ButtonContent>
  )

  if (typeof props.href === 'string') {
    const anchorProps = domProps(props) as Omit<ButtonAsAnchor, keyof Shared>
    const external = props.href.startsWith('http')
    return (
      <a
        {...anchorProps}
        className={classes}
        data-tone={tone}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    )
  }

  const buttonProps = domProps(props) as Omit<ButtonAsButton, keyof Shared>
  return (
    <button {...buttonProps} type={buttonProps.type ?? 'button'} className={classes} data-tone={tone}>
      {content}
    </button>
  )
}
