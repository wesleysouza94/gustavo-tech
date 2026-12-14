import { ArrowRight, Lightning, ShieldCheck, Star, WhatsappLogo } from '@phosphor-icons/react'
import heroImage from '../../assets/images/hero.png'
import { Button } from '../../components/ui/Button.tsx'
import { Reveal } from '../../components/ui/Reveal.tsx'
import { GradientText } from '../../components/ui/GradientText.tsx'
import { whatsappHref } from '../../config/site.ts'

const highlights = [
  { icon: Lightning, lines: ['Atendimento', 'Rápido'], weight: 'regular' },
  { icon: ShieldCheck, lines: ['Serviço', 'Confiável'], weight: 'fill' },
  { icon: Star, lines: ['Suporte', 'Especializado'], weight: 'regular' },
] as const

export function Hero() {
  return (
    <section id="inicio" className="relative flex scroll-mt-20 flex-col overflow-hidden lg:block lg:min-h-[calc(100dvh-4.5rem)]">
      <div className="relative order-2 h-64 w-full sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:order-none lg:h-auto lg:w-[58%]">
        <img
          src={heroImage}
          alt="Computador gamer com gabinete e iluminação RGB azul e roxa sobre a mesa"
          width={1256}
          height={1088}
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[70%_center]"
        />
        <div className="hero-scrim" />
      </div>

      <div className="container relative z-10 py-8 sm:py-10 lg:min-h-[calc(100dvh-4.5rem)] lg:py-12">
        <Reveal className="max-w-xl">
          <p className="badge">
            <Lightning size={16} weight="fill" className="text-accent" aria-hidden="true" />
            Assistência Técnica em TI
          </p>
          <h1 className="mt-5 font-sora text-5xl font-bold leading-[1.02] tracking-tight text-text sm:text-6xl lg:text-7xl">
            Gustavo.<span className="text-accent">Tech</span>
          </h1>
          <p className="mt-4 max-w-[16ch] font-sora text-[1.7rem] font-semibold leading-[1.15] text-text sm:max-w-xl sm:text-4xl lg:text-[2.6rem]">
            Seu computador sempre funcionando no seu <GradientText>melhor!</GradientText>
          </p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-textMuted sm:text-base">
            Assistência técnica especializada em informática, com foco em PC Gamer, computadores e notebooks.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button
              href={whatsappHref()}
              variant="whatsapp"
              className="w-full sm:w-auto"
              iconLeft={<WhatsappLogo size={32} weight="fill" aria-hidden="true" />}
              iconRight={<ArrowRight size={16} aria-hidden="true" />}
            >
              Falar no WhatsApp
            </Button>
            <Button
              href="#servicos"
              variant="outline"
              className="w-full sm:w-auto"
              iconRight={<ArrowRight size={16} aria-hidden="true" />}
            >
              Conheça os Serviços
            </Button>
          </div>
          <ul className="mt-8 flex items-center">
            {highlights.map((item, index) => (
              <li key={item.lines[0]} className="flex min-w-0 items-center">
                {index > 0 ? <span className="mx-2.5 h-8 w-px shrink-0 bg-border sm:mx-4" aria-hidden="true" /> : null}
                <span className="flex items-center gap-2">
                  <item.icon size={18} weight={item.weight} className="shrink-0 text-accent" aria-hidden="true" />
                  <span className="text-[11px] leading-tight text-textSoft sm:text-sm">
                    {item.lines[0]}
                    <br />
                    {item.lines[1]}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
