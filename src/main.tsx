import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css';
import App from './App.tsx';
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from './RTK/store.ts'
import { HelmetProvider } from "react-helmet-async"; 
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <Provider store={store}>
          <App />
        </Provider>
      </BrowserRouter>

    </HelmetProvider>
  </StrictMode>,
)
