import { Star } from '@phosphor-icons/react'
import { GlassCard } from '../../components/ui/GlassCard.tsx'
import { Reveal } from '../../components/ui/Reveal.tsx'
import { GradientText } from '../../components/ui/GradientText.tsx'
import { SectionTitle } from '../../components/ui/SectionTitle.tsx'

type Testimonial = {
  name: string
  text: string
  avatar?: string
}

const testimonials: Testimonial[] = [
  {
    name: 'Lucas Ferreira',
    text: 'Atendimento excelente o Gustavo resolveu meu problema rapidinho! Super recomendo a Gustavo.Tech.',
  },
  {
    name: 'Mariana Souza',
    text: 'Meu PC Gamer voltou a voar! Nenhum outro técnico descobriu o problema e o Gustavo resolveu na hora.',
  },
  {
    name: 'Rafael Oliveira',
    text: 'Serviço de qualidade e atendimento em casa, tudo funcionando novamente. Recomendo de mais o gusta!',
  },
]

function initials(name: string) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join('')
    .toUpperCase()
}

function Avatar({ name, avatar }: { name: string; avatar?: string }) {
  if (avatar) {
    return <img src={avatar} alt="" width={56} height={56} className="h-14 w-14 shrink-0 rounded-full object-cover" />
  }

  return (
    <span className="avatar-fallback" aria-hidden="true">
      {initials(name)}
    </span>
  )
}

function Stars() {
  return (
    <div className="mt-2 flex gap-0.5" role="img" aria-label="5 de 5 estrelas">
      {Array.from({ length: 5 }, (_, index) => (
        <Star key={index} size={14} weight="fill" className="text-star" aria-hidden="true" />
      ))}
    </div>
  )
}

export function Testimonials() {
  return (
    <section id="depoimentos" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
      <div className="container">
        <Reveal>
          <SectionTitle
            eyebrow="O QUE NOSSOS CLIENTES DIZEM"
            title={
              <>
                A confiança de quem já <GradientText>resolveu</GradientText> com a gente
              </>
            }
          />
        </Reveal>
        <div className="scrollbar-none -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0 lg:mt-12 lg:grid lg:grid-cols-3 lg:overflow-visible">
          {testimonials.map((item, index) => (
            <Reveal key={item.name} className="w-[85%] shrink-0 snap-center sm:w-[46%] lg:w-auto" delay={index * 80}>
              <GlassCard className="h-full p-5">
                <figure className="flex h-full gap-3">
                  <Avatar name={item.name} avatar={item.avatar} />
                  <div className="min-w-0">
                    <blockquote>
                      <p className="text-sm leading-relaxed text-textSoft">&ldquo;{item.text}&rdquo;</p>
                    </blockquote>
                    <figcaption className="mt-3 text-sm font-semibold text-text">{item.name}</figcaption>
                    <Stars />
                  </div>
                </figure>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
