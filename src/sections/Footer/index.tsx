import { DiscordLogo, InstagramLogo, YoutubeLogo } from '@phosphor-icons/react'
import { Logo } from '../../components/ui/Logo.tsx'
import { site } from '../../config/site.ts'
import { useActiveSection } from '../../hooks/useActiveSection.ts'
import { cn } from '../../lib/cn.ts'

const links = [
  { href: '#inicio', id: 'inicio', label: 'Início' },
  { href: '#servicos', id: 'servicos', label: 'Serviços' },
  { href: '#sobre', id: 'sobre', label: 'Sobre' },
  { href: '#depoimentos', id: 'depoimentos', label: 'Depoimentos' },
  { href: '#contato', id: 'contato', label: 'Contato' },
]

const social = [
  { href: site.social.instagram, label: 'Instagram', icon: InstagramLogo },
  { href: site.social.youtube, label: 'YouTube', icon: YoutubeLogo },
  { href: site.social.discord, label: 'Discord', icon: DiscordLogo },
]

export function Footer() {
  const active = useActiveSection()

  return (
    <footer className="border-t border-borderSoft">
      <div className="container py-8">
        <div className="flex flex-col items-center gap-6 lg:flex-row lg:justify-between">
          <Logo />
          <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2" aria-label="Rodapé">
            {links.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={cn('nav-link', active === link.id && 'is-active')}
                aria-current={active === link.id ? 'page' : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-1">
            {social.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="social-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
              >
                <item.icon size={20} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
        <div className="mt-6 h-px bg-border" />
        <div className="mt-4 grid gap-2 text-center text-sm text-textMuted md:grid-cols-3 md:items-center">
          <span className="hidden md:block" aria-hidden="true" />
          <p>© {site.year} Gustavo.Tech. Todos os direitos reservados.</p>
          <p className="text-accent md:text-right">{site.tagline}</p>
        </div>
      </div>
    </footer>
  )
}
