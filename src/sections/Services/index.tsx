import {
  ChartLineUp,
  CloudArrowUp,
  GameController,
  Gear,
  Headset,
  Laptop,
  ShareNetwork,
  ShieldCheck,
  type Icon,
} from '@phosphor-icons/react'
import { GlassCard } from '../../components/ui/GlassCard.tsx'
import { Reveal } from '../../components/ui/Reveal.tsx'
import { SectionTitle } from '../../components/ui/SectionTitle.tsx'

const services: { title: string; description: string; icon: Icon }[] = [
  {
    icon: Laptop,
    title: 'Formatação e Instalação de Sistemas',
    description: 'Windows, Linux e mais.',
  },
  {
    icon: Gear,
    title: 'Manutenção de Computadores e Notebooks',
    description: 'Diagnóstico preciso e solução eficiente.',
  },
  {
    icon: GameController,
    title: 'PC Gamer',
    description: 'Desempenho máximo para sua gameplay.',
  },
  {
    icon: ChartLineUp,
    title: 'Upgrade de Hardware',
    description: 'Mais performance para o seu setup.',
  },
  {
    icon: ShieldCheck,
    title: 'Remoção de Vírus e Malware',
    description: 'Seu PC seguro novamente.',
  },
  {
    icon: ShareNetwork,
    title: 'Redes e Conectividade',
    description: 'Configuração e suporte de rede.',
  },
  {
    icon: CloudArrowUp,
    title: 'Backup e Recuperação de Dados',
    description: 'Não perca seus arquivos.',
  },
  {
    icon: Headset,
    title: 'Suporte Técnico Remoto e Presencial',
    description: 'Atendimento onde você estiver.',
  },
]

export function Services() {
  return (
    <section id="servicos" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
      <div className="container">
        <Reveal>
          <SectionTitle
            eyebrow="NOSSOS SERVIÇOS"
            title="Soluções completas em TI"
            subtitle="De problemas simples a demandas complexas, estamos prontos para ajudar."
          />
        </Reveal>
        <div className="relative mt-10 sm:mt-12">
          <div className="circuit-frame pointer-events-none absolute -inset-x-2 -inset-y-4 hidden md:block" aria-hidden="true">
            <span className="circuit-node -left-1 -top-1" />
            <span className="circuit-node -right-1 -top-1" />
            <span className="circuit-node -bottom-1 -left-1" />
            <span className="circuit-node -right-1 -bottom-1" />
            <span className="absolute -left-8 top-10 hidden h-px w-8 bg-border lg:block" />
            <span className="absolute -right-8 bottom-10 hidden h-px w-8 bg-border lg:block" />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <Reveal key={service.title} className="h-full" delay={index * 60}>
                <GlassCard className="flex h-full flex-col items-center px-4 py-7 text-center">
                  <service.icon className="icon-glow" size={32} weight="regular" aria-hidden="true" />
                  <h3 className="mt-4 font-sora text-[0.95rem] font-semibold leading-snug text-text">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-textMuted">{service.description}</p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
