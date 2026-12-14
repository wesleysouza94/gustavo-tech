import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import logoG from './assets/images/LogoG.png'
import App from './App.tsx'
import { applyTheme } from './theme/applyTheme.ts'
import './index.css'

applyTheme()

const favicon = document.querySelector<HTMLLinkElement>("link[rel='icon']")
if (favicon) {
  favicon.type = 'image/png'
  favicon.href = logoG
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
