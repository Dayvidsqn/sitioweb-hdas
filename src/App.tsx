import { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'  // 👈 Importa Helmet
import Inicio from './components/Inicio'
import Navbar from './components/Navbar'
import Nosotros from './components/Nosotros'
import Contacto from './components/Contacto'
import Footer from './components/Footer'
import Icons from "./components/Icons";
import Propuesta from './components/Propuesta'
import 'flowbite';
import 'bootstrap/dist/css/bootstrap.min.css'
import '@fontsource/space-grotesk';
import { CircularProgress, Box } from '@mui/material'

function App() {
  const [seccion, setSeccion] = useState('inicio')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  // 👈 Configuración de metadatos según la sección activa
  const getMetadata = () => {
    switch(seccion) {
      case 'inicio':
        return {
          title: 'Inicio | Tu Nombre - Desarrollo Web',
          description: 'Bienvenido a mi sitio web. Ofrezco soluciones de desarrollo web modernas y profesionales.',
          keywords: 'desarrollo web, react, frontend, programador'
        }
      case 'propuesta':
        return {
          title: 'Propuesta | Servicios de Desarrollo Web',
          description: 'Conoce mi propuesta de valor y cómo puedo ayudarte a transformar tus ideas en realidad digital.',
          keywords: 'servicios web, propuesta, desarrollo a medida, consultoría'
        }
      case 'nosotros':
        return {
          title: 'Nosotros | Conoce al Equipo',
          description: 'Conoce más sobre nosotros, nuestra experiencia y pasión por la tecnología.',
          keywords: 'equipo, experiencia, desarrolladores, tecnología'
        }
      case 'contacto':
        return {
          title: 'Contacto | Hablemos de tu Proyecto',
          description: 'Contáctame para empezar a trabajar en tu próximo proyecto web.',
          keywords: 'contacto, email, proyectos, colaboración'
        }
      default:
        return {
          title: 'Mi Sitio Web | Desarrollo Profesional',
          description: 'Sitio web profesional de desarrollo y tecnología.',
          keywords: 'web, desarrollo, tecnología'
        }
    }
  }

  const metadata = getMetadata()

  // Mostrar loader mientras loading sea true
  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          backgroundColor: '#f5f5f5'
        }}
      >
        <CircularProgress size={60} />
      </Box>
    )
  }

  return (
    <>
      {/* 👈 Helmet con metadatos dinámicos */}
      <Helmet>
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
        <meta name="keywords" content={metadata.keywords} />
        <meta name="author" content="Tu Nombre" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        
        {/* 👈 Opcional: Open Graph para redes sociales */}
        <meta property="og:title" content={metadata.title} />
        <meta property="og:description" content={metadata.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://tu-sitio.onrender.com" />
        
        {/* 👈 Opcional: Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={metadata.title} />
        <meta name="twitter:description" content={metadata.description} />
      </Helmet>

      <div>
        <Navbar onSelect={setSeccion} />
        <main>
          {seccion === 'inicio' && <Inicio />}
          {seccion === 'propuesta' && <Propuesta />}
          {seccion === 'nosotros' && <Nosotros />}
          {seccion === 'contacto' && <Contacto />}
        </main>
        <Icons />
        <Footer />
      </div>
    </>
  )
}

export default App