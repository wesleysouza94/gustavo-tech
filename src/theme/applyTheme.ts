import { themeStyleSheet } from './colors.ts'

export function applyTheme() {
  const style = document.getElementById('theme-vars') ?? document.createElement('style')
  style.id = 'theme-vars'
  style.textContent = themeStyleSheet()
  document.head.prepend(style)
}
