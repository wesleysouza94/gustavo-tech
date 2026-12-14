import { ArrowRight, List, WhatsappLogo, X } from '@phosphor-icons/react'
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Button } from '../../components/ui/Button.tsx'
import { Logo } from '../../components/ui/Logo.tsx'
import { whatsappHref } from '../../config/site.ts'
import { useActiveSection } from '../../hooks/useActiveSection.ts'
import { cn } from '../../lib/cn.ts'

const links = [
  { href: '#inicio', id: 'inicio', label: 'Início' },
  { href: '#servicos', id: 'servicos', label: 'Serviços' },
  { href: '#sobre', id: 'sobre', label: 'Sobre' },
  { href: '#depoimentos', id: 'depoimentos', label: 'Depoimentos' },
  { href: '#contato', id: 'contato', label: 'Contato' },
]

export function Header() {
  const active = useActiveSection()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className={cn('site-header', scrolled && 'is-scrolled')}>
      <div className="container flex h-16 items-center justify-between lg:h-[4.5rem]">
        <Logo />
        <nav className="hidden items-center gap-5 lg:flex xl:absolute xl:left-1/2 xl:-translate-x-1/2 xl:gap-7" aria-label="Principal">
          {links.map((link) => (
            <a key={link.id} href={link.href} className={cn('nav-link', active === link.id && 'is-active')} aria-current={active === link.id ? 'page' : undefined}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center">
          <Button
            href={whatsappHref()}
            variant="outline"
            tone="whatsapp"
            className="hidden lg:inline-flex"
            iconLeft={<WhatsappLogo size={30} weight="fill" aria-hidden="true" />}
            iconRight={<ArrowRight size={16} aria-hidden="true" />}
          >
            Solicitar Atendimento
          </Button>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-text lg:hidden"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={22} /> : <List size={22} />}
          </button>
        </div>
      </div>

      {createPortal(
      <div className={cn('fixed inset-0 z-50 lg:hidden', open ? 'visible' : 'invisible')} inert={!open}>
        <button
          type="button"
          className={cn('absolute inset-0 bg-scrim transition-opacity', open ? 'opacity-100' : 'opacity-0')}
          aria-label="Fechar menu"
          tabIndex={open ? 0 : -1}
          onClick={close}
        />
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          aria-hidden={!open}
          className={cn('drawer', open && 'is-open')}
        >
          <div className="flex items-center justify-between">
            <Logo onClick={close} />
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-text"
              aria-label="Fechar menu"
              onClick={close}
            >
              <X size={22} />
            </button>
          </div>
          <nav className="flex flex-col" aria-label="Mobile">
            {links.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={cn('drawer-link', active === link.id && 'is-active')}
                onClick={close}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <Button
            href={whatsappHref()}
            variant="whatsapp"
            className="mt-auto w-full"
            iconLeft={<WhatsappLogo size={30} weight="fill" aria-hidden="true" />}
            iconRight={<ArrowRight size={16} aria-hidden="true" />}
            onClick={close}
          >
            Solicitar Atendimento
          </Button>
        </div>
      </div>,
      document.body,
      )}
    </header>
  )
}
