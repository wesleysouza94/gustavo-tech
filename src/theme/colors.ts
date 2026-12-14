function kebab(key: string) {
  return key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)
}

export const colors = {
  background: '#030817',
  backgroundDeep: '#020510',
  primary: '#087BFF',
  accent: '#00D9FF',
  whatsapp: '#00DFA5',
  star: '#F5B942',
  text: '#F4F8FF',
  textMuted: '#93A4C4',
  textSoft: '#D5E2F5',
  ink: '#031018',
  white: '#FFFFFF',
  surface: 'rgba(8, 20, 48, 0.62)',
  surfaceHover: 'rgba(12, 34, 72, 0.78)',
  glass: 'rgba(7, 18, 44, 0.62)',
  glassStrong: 'rgba(4, 12, 32, 0.88)',
  header: 'rgba(3, 8, 23, 0.8)',
  headerSolid: 'rgba(3, 8, 23, 0.94)',
  scrim: 'rgba(3, 8, 23, 0.62)',
  border: 'rgba(126, 186, 255, 0.18)',
  borderSoft: 'rgba(126, 186, 255, 0.1)',
  borderStrong: 'rgba(0, 217, 255, 0.55)',
  borderWhatsapp: 'rgba(0, 223, 165, 0.72)',
  glowPrimary: 'rgba(8, 123, 255, 0.45)',
  glowAccent: 'rgba(0, 217, 255, 0.4)',
  glowWhatsapp: 'rgba(0, 223, 165, 0.4)',
  glowSoft: 'rgba(8, 123, 255, 0.18)',
  highlight: 'rgba(0, 217, 255, 0.14)',
} as const

export const effects = {
  borderGradient:
    'linear-gradient(145deg, var(--color-border-strong), var(--color-border) 38%, var(--color-border-soft) 68%, var(--color-primary))',
  heroScrim:
    'linear-gradient(90deg, var(--color-background) 0%, var(--color-background) 6%, transparent 52%)',
  heroScrimMobile:
    'linear-gradient(180deg, var(--color-background) 0%, transparent 26%, transparent 68%, var(--color-background) 100%)',
  whyScrim: 'linear-gradient(90deg, transparent 46%, var(--color-background) 98%)',
  whyScrimMobile: 'linear-gradient(180deg, transparent 52%, var(--color-background) 100%)',
  gridImage:
    'linear-gradient(var(--color-border-soft) 1px, transparent 1px), linear-gradient(90deg, var(--color-border-soft) 1px, transparent 1px)',
  radialGlow: 'radial-gradient(ellipse at 15% 0%, var(--color-glow-soft), transparent 58%)',
  radialGlowRight: 'radial-gradient(ellipse at 100% 10%, var(--color-glow-primary), transparent 46%)',
  shadowCard: '0 12px 32px var(--color-glow-soft)',
  shadowCardHover: '0 18px 42px var(--color-glow-primary)',
  shadowWhatsapp: '0 8px 24px var(--color-glow-whatsapp)',
  shadowAccent: '0 0 22px var(--color-glow-accent)',
  shadowHeader: '0 10px 30px var(--color-glow-soft)',
  avatarGradient: 'linear-gradient(145deg, var(--color-primary), var(--color-accent))',
  iconGlow: 'drop-shadow(0 0 8px var(--color-glow-accent))',
} as const

export function themeStyleSheet() {
  const colorVars = Object.entries(colors).map(([key, value]) => `--color-${kebab(key)}:${value}`)
  const effectVars = Object.entries(effects).map(([key, value]) => `--effect-${kebab(key)}:${value}`)
  return `:root{${[...colorVars, ...effectVars].join(';')}}html,body{background:var(--color-background);color:var(--color-text);margin:0}`
}
