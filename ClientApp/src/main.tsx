import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './themes/dx.generic.MYNR-theme.css';
import './themes/MYNR-colors.css';
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
