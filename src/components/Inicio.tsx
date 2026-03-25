import { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import { FaGlobeAmericas, FaHandsHelping,} from 'react-icons/fa'
import { FaSchool } from 'react-icons/fa6'
import { IoIosBookmarks } from 'react-icons/io'
import Contacto from './Contacto'

function Inicio() {
  useEffect(() => {
    const carouselElement = document.querySelector('#carouselExampleIndicators');
    if (carouselElement) {
      // @ts-ignore - Bootstrap Carousel no tiene tipado TS oficial
      new window.bootstrap.Carousel(carouselElement, {
        interval: 5000,
        ride: 'carousel',
        wrap: true,
      });
    }
  }, []);
  return (
    <div className='bg-blue-50 -mb-10'>
      {/* carrusel inicio*/}
      <div
        id="carouselExampleIndicators"
        className="carousel slide mx-auto w-full"
        data-bs-ride="carousel"
        data-bs-interval="5000"
        data-bs-wrap="true"
        
      >
        <div className="carousel-indicators">
          <button
            type="button"
            data-bs-target="#carouselExampleIndicators"
            data-bs-slide-to="0"
            className="active"
            aria-current="true"
            aria-label="Slide 1"
          ></button>
          <button
            type="button"
            data-bs-target="#carouselExampleIndicators"
            data-bs-slide-to="1"
            aria-label="Slide 2"
          ></button>
          <button
            type="button"
            data-bs-target="#carouselExampleIndicators"
            data-bs-slide-to="2"
            aria-label="Slide 3"
          ></button>
        </div>
        
        {/* Imágenes */}
        <div className="carousel-inner">
          <div className="carousel-item active">
            <picture>
              {/* Versión escritorio */}
              <source media="(min-width: 768px)" srcSet="/img1.png" />
              {/* Versión móvil */}
              <source media="(max-width: 767px)" srcSet="/img1-mobile.png" />
              <img
                src="/img1-desktop.png"
                alt="Slide 1"
                className="d-block w-100 h-auto object-cover"
                style={{ height: '730px' }}
              />
            </picture>
          </div>
          <div className="carousel-item">
            <picture>
              <source media="(min-width: 768px)" srcSet="/img2.png" />
              <source media="(max-width: 767px)" srcSet="/img1-mobile.png" />
              <img
                src="/img2-desktop.png"
                alt="Slide 2"
                className="d-block w-100 h-auto object-cover"
              />
            </picture>
          </div>
          <div className="carousel-item">
            <picture>
              <source media="(min-width: 768px)" srcSet="/img2.jpg" />
              <source media="(max-width: 767px)" srcSet="/img1-mobile.png" />
              <img
                src="/img3-desktop.png"
                alt="Slide 3"
                className="d-block w-100 h-auto object-cover"
              />
            </picture>
          </div>
        </div>

        {/* Controles */}
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleIndicators"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleIndicators"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
      {/* Texto debajo del carrusel */}
      <div className="text-center text-green-600 text-2xl font-space-grotesk font-bold mt-3" > COLEGIO EN CARABAYLLO - PUNCHAUCA | COLEGIO INCIAL - PRIMARIA</div>

      {/* Sección de niveles del colegio */}
      <div className="text-blue-500 text-6xl font-black font-space-grotesk text-center mt-5">CONOCE NUESTROS NIVELES <br/> DE FORMACIÓN</div>
      ^{/*Nivel inicial */}
      <div className="container mx-auto mt-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Imagen 1 */}
          <div className="text-center">
            <img src="/img1_inicial.jpeg" alt="Imagen 1" className="w-64 h-64 mx-auto border-8 rounded-full shadow-lg object-cover border-green-500" />
            <p className="mt-3 text-4xl font-space-grotesk font-black text-blue-500">
              NIVEL INICIAL
            </p>
            <p className="mt-3 text-2xl font-space-grotesk font-black text-gray-500 text-justify p-4">
              Contamos con un programa educativo integral para niños de 3 a 5 años, enfocado en el desarrollo emocional, social y cognitivo a través del juego y la exploración. Ademas de un ambiente seguro y estimulante que fomenta la creatividad y el amor por el aprendizaje.
            </p>
            <button className="mt-4 px-6 py-2 bg-blue-500 text-white hover:bg-blue-600 transition !rounded-full">
              Más Información
            </button>
          </div>

          {/* Imagen 2 */}
          <div className="text-center">
            <img src="/img1_primaria.jpeg" alt="Imagen 2" className="w-64 h-64 mx-auto border-8 rounded-full shadow-lg object-cover border-green-500" />
            <p className="mt-3 text-4xl font-space-grotesk font-black text-blue-500">
              NIVEL PRIMARIA
            </p>
            <p className="mt-3 text-2xl font-space-grotesk font-black text-gray-500 text-justify p-4">
              Contamos con un programa educativo integral para niños de 6 a 11 años, enfocado en el desarrollo académico, social y emocional. Nuestro enfoque pedagógico promueve el pensamiento crítico, la creatividad y el trabajo en equipo, preparando a los estudiantes para los desafíos futuros.
            </p>
            <button className="mt-4 px-6 py-2 bg-blue-500 text-white hover:bg-blue-600 transition !rounded-full">
              Más Información
            </button>
          </div>
        </div>
      </div>
      {/*Porque elegir DAS? */}
      <div className='container mx-auto mt-20'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-3'>
          <div className='lg:-ml-10 justify-center flex flex-col'>
            <p className='font-space-grotesk text-5xl font-black text-green-500 text-left'>
              ¿Por qué elegir High David Ausubel School?
            </p>
            <p className='text-2xl font-space-grotesk text-gray-500 font-black text-left mt-3'>Porque somos un colegio que se preocupa por el desarrollo integral de nuestros estudiantes, brindando una educación de calidad y un ambiente seguro y estimulante.</p>
          </div>
          <div>
            <div className="container relative mx-auto p-5 rounded-3xl shadow-lg">
              {/* Fondo con la imagen invertida */}
              <div className="absolute inset-0 bg-[url('/fondo_das2.avif')] rounded-3xl bg-cover bg-center invert"></div>
              <div className="absolute inset-0 rounded-3xl pointer-events-none bg-blue-500/80"></div>
              <div className="relative z-10 text-white font-space-grotesk font-bold">
                <IoIosBookmarks className='text-white size-15'/>
              </div>
              <div className="relative z-10 text-white font-space-grotesk font-bold text-2xl">
                Excelencia educativa
              </div>
              <div className='relative z-10 text-white font-space-grotesk mt-3'>
                Plan de estudios innovador que fomenta el pensamiento crítico, la creatividad y el aprendizaje significativo.
              </div>
            </div>
            <div className="container relative mx-auto mt-3 p-5 rounded-3xl shadow-lg">
              {/* Fondo con la imagen invertida */}
              <div className="absolute inset-0 bg-[url('/fondo_das2.avif')] rounded-3xl bg-cover bg-center invert"></div>
              <div className="absolute inset-0 rounded-3xl pointer-events-none bg-blue-400/90"></div>
              <div className="relative z-10 text-white font-space-grotesk font-bold">
                <FaHandsHelping className='text-white size-15'/>
              </div>
              <div className="relative z-10 text-white font-space-grotesk font-bold text-2xl">
                Desarrollo humano y valores
              </div>
              <div className='relative z-10 text-white font-space-grotesk mt-3'>
                Educamos en valores, promoviendo el respeto, la responsabilidad y el trabajo en equipo.
              </div>
            </div>
          </div>
          <div>
            <div className="container relative mx-auto p-5 rounded-3xl shadow-lg">
              {/* Fondo con la imagen invertida */}
              <div className="absolute inset-0 bg-[url('/fondo_das2.avif')] rounded-3xl bg-cover bg-center invert"></div>
              <div className="absolute inset-0 rounded-3xl pointer-events-none bg-blue-400/90"></div>
              <div className="relative z-10 text-white font-space-grotesk font-bold">
                <FaSchool className='text-white size-15'/>
              </div>
              <div className="relative z-10 text-white font-space-grotesk font-bold text-2xl">
                Ambiente moderno
              </div>
              <div className='relative z-10 text-white font-space-grotesk mt-3'>
                Contamos con instalaciones seguras, áreas verdes y tecnología de vanguardia para potenciar el aprendizaje.
              </div>
            </div>
            <div className="container relative mx-auto mt-3 p-5 rounded-3xl shadow-lg">
              {/* Fondo con la imagen invertida */}
              <div className="absolute inset-0 bg-[url('/fondo_das2.avif')] rounded-3xl bg-cover bg-center invert"></div>
              <div className="absolute inset-0 rounded-3xl pointer-events-none bg-blue-500/80"></div>
              <div className="relative z-10 text-white font-space-grotesk font-bold">
                <FaGlobeAmericas className='text-white size-15'/>
              </div>
              <div className="relative z-10 text-white font-space-grotesk font-bold text-2xl">
                Identidad cultural
              </div>
              <div className='relative z-10 text-white font-space-grotesk mt-3'>
                Fomentamos el sentido de pertenencia, la identidad cultural y la participación activa en la comunidad.
              </div>
            </div>
          </div>
        </div>
      </div>
      <Contacto />
    </div>
  )
}

export default Inicio
