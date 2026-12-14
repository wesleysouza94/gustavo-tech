export const site = {
  name: 'Gustavo.Tech',
  title: 'Gustavo.Tech | Assistência Técnica em TI',
  description:
    'Assistência técnica especializada em informática, com foco em PC Gamer, computadores e notebooks.',
  whatsappNumber: '5516997408020',
  whatsappMessage: 'Olá! Gostaria de solicitar atendimento técnico com a Gustavo.Tech.',
  year: new Date().getFullYear(),
  tagline: 'Tecnologia a seu favor. Sempre.',
  social: {
    instagram: 'https://instagram.com/',
    youtube: 'https://youtube.com/',
    discord: 'https://discord.com/',
  },
} as const

export function whatsappHref(message: string = site.whatsappMessage) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`
}
