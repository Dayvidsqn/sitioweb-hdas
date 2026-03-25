import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'  // 👈 Añade esta importación
import './index.css'
import App from './App.tsx'
import 'flowbite';
import 'bootstrap/dist/css/bootstrap.min.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>  {/* 👈 Envuelve App con HelmetProvider */}
      <App />
    </HelmetProvider>
  </StrictMode>,
)