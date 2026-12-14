import { ArrowRight, RocketLaunch, WhatsappLogo } from '@phosphor-icons/react'
import { Button } from '../../components/ui/Button.tsx'
import { Reveal } from '../../components/ui/Reveal.tsx'
import { whatsappHref } from '../../config/site.ts'

export function CtaBanner() {
  return (
    <section id="contato" className="scroll-mt-24 px-5 py-8 sm:px-6 lg:px-8">
      <Reveal className="cta-frame mx-auto max-w-6xl">
        <div className="cta-inner flex flex-col items-start gap-5 px-5 py-6 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10 lg:py-7">
          <div className="flex items-start gap-4">
            <span className="cta-icon">
              <RocketLaunch size={26} weight="fill" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-sora text-xl font-semibold leading-tight text-text sm:text-2xl">
                Pronto para resolver seu problema?
              </h2>
              <p className="mt-1 max-w-xl text-sm leading-relaxed text-textMuted sm:text-base">
                Fale agora com a Gustavo.Tech e tenha seu computador de volta em pouco tempo!
              </p>
            </div>
          </div>
          <Button
            href={whatsappHref()}
            variant="whatsapp"
            className="w-full lg:w-auto"
            iconLeft={<WhatsappLogo size={32} weight="fill" aria-hidden="true" />}
            iconRight={<ArrowRight size={16} aria-hidden="true" />}
          >
            Solicitar Atendimento via WhatsApp
          </Button>
        </div>
      </Reveal>
    </section>
  )
}
