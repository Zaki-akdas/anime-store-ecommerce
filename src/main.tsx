import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { initConsole } from './utils/console'

// Initialize console improvements (clean up extension errors)
initConsole();

// Build stamp removed; Vite handles cache busting via hashed filenames

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
