import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import './themes/dx.generic.MYNR-theme.css';
import './themes/MYNR-theme-extended.css';
import './index.css'
import { App } from './App.tsx'
import { store } from './redux/store/store'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)
