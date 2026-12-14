import { Handshake, Lightning, SealCheck, UserCircle, type Icon } from '@phosphor-icons/react'
import whyImage from '../../assets/images/why-choose.png'
import { Reveal } from '../../components/ui/Reveal.tsx'
import { SectionTitle } from '../../components/ui/SectionTitle.tsx'

const reasons: { lines: [string, string]; icon: Icon }[] = [
  { icon: Lightning, lines: ['Atendimento', 'Ágil'] },
  { icon: Handshake, lines: ['Preço', 'Justo'] },
  { icon: SealCheck, lines: ['Garantia', 'no Serviço'] },
  { icon: UserCircle, lines: ['Suporte', 'Especializado'] },
]

export function WhyChoose() {
  return (
    <section id="sobre" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
      <div className="container grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <Reveal className="relative">
          <div className="pointer-events-none absolute left-8 top-8 -z-10 h-40 w-40 rounded-full bg-glowSoft blur-3xl" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-2xl">
            <img
              src={whyImage}
              alt="Setup com monitor exibindo a marca Gustavo.Tech, cadeira gamer e headset"
              width={1280}
              height={592}
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] h-auto w-full object-cover"
            />
            <div className="why-scrim" />
          </div>
        </Reveal>
        <Reveal delay={80}>
          <SectionTitle
            align="left"
            className="mb-0"
            eyebrow="POR QUE ESCOLHER A GUSTAVO.TECH"
            title="Tecnologia, confiança e atendimento de verdade"
            subtitle="Com experiência no mercado e paixão por tecnologia, a Gustavo.Tech oferece um atendimento próximo, soluções eficientes e suporte especializado em TI."
          />
          <ul className="mt-8 grid grid-cols-2 gap-y-6 lg:grid-cols-4">
            {reasons.map((reason, index) => (
              <li
                key={reason.lines.join('-')}
                className={index > 0 ? 'flex flex-col items-center px-2 text-center lg:border-l lg:border-border' : 'flex flex-col items-center px-2 text-center'}
              >
                <reason.icon size={26} className="text-accent" aria-hidden="true" />
                <span className="mt-3 text-sm leading-tight text-textSoft">
                  {reason.lines[0]}
                  <br />
                  {reason.lines[1]}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
