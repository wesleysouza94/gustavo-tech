import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { themeStyleSheet } from './src/theme/colors.ts'

function themeVars(): Plugin {
  return {
    name: 'theme-vars',
    transformIndexHtml(html) {
      const tag = `<style id="theme-vars">${themeStyleSheet()}</style>`
      if (html.includes('id="theme-vars"')) return html
      return html.replace('</head>', `${tag}</head>`)
    },
  }
}

export default defineConfig({
  plugins: [react(), themeVars()],
})
