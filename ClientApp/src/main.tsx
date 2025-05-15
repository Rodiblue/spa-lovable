import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './themes/dx.generic.MYNR-theme.css';
import './themes/MYNR-theme-extended.css';
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
