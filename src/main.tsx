import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Fonts are served from this site (no Google Fonts round trips), Latin and
// Devanagari only. Archivo's Latin face is declared at the top of index.css.
import '@fontsource/jetbrains-mono/latin-500.css'
import '@fontsource/jetbrains-mono/latin-700.css'
import '@fontsource/jetbrains-mono/latin-800.css'
import '@fontsource/noto-sans-devanagari/devanagari-500.css'
import '@fontsource/noto-sans-devanagari/devanagari-800.css'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
