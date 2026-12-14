import type { Config } from 'tailwindcss'
import { colors } from './src/theme/colors.ts'

function kebab(key: string) {
  return key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)
}

const mappedColors = Object.fromEntries(
  Object.keys(colors).map((key) => [key, `var(--color-${kebab(key)})`]),
)

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1.25rem',
        sm: '1.5rem',
        lg: '2rem',
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1120px',
        '2xl': '1180px',
      },
    },
    extend: {
      colors: mappedColors,
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        sora: ['Sora', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config
