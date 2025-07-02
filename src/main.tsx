import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import './index.scss'
import './themes/dx.generic.devextreme-mynr-scheme/dx.generic.devextreme-mynr-scheme.css'
import { App } from './App.tsx'
import { store } from './redux/store/store'
import { ThemeProvider } from './providers/ThemeProvider.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <ThemeProvider>
          <App/>
        </ThemeProvider>
      </BrowserRouter>
    </Provider>
  </StrictMode>,
)
