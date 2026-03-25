import { useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/solid";

interface Valor {
  titulo: string;
  descripcion: string;
  img: string;
}

function Nosotros() {
  const valores: Valor[] = [
    {
      titulo: "Inclusión",
      descripcion:
        "Fomentamos un ambiente donde todos los estudiantes se sientan valorados y respetados, independientemente de sus diferencias.",
      img: "/img1.jpg",
    },
    {
      titulo: "Innovación",
      descripcion:
        "Promovemos el uso de nuevas tecnologías y metodologías para enriquecer el proceso de enseñanza-aprendizaje.",
      img: "/img1.jpg",
    },
    {
      titulo: "Compromiso",
      descripcion:
        "Estamos comprometidos con el desarrollo integral de nuestros estudiantes, apoyando su crecimiento académico y personal.",
      img: "/img1.jpg",
    },
    {
      titulo: "Colaboración",
      descripcion:
        "Creemos en la importancia de la colaboración entre estudiantes, docentes y familias para crear una comunidad educativa sólida y efectiva.",
      img: "/img1.jpg",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? valores.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === valores.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="bg-blue-100">
      {/* David Ausubel */}
      <div className="container mx-auto p-5 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-32 mt-5">
          <div className="text-left font-space-grotesk">
            <div className="text-3xl text-blue-800 font-black">David Ausubel</div>
            <div className="text-lg text-gray-600 mt-3">
              Psicólogo estadounidense (1918-2008) conocido por su teoría del
              aprendizaje significativo, que resalta la importancia de vincular
              nueva información con conocimientos previos para facilitar la
              comprensión y retención...
            </div>
            <div className="text-lg font-black italic mt-5 text-right">
              "El factor más importante que influye en el aprendizaje es lo que
              el alumno ya sabe. Averigüese esto, y enseñe consecuente."
              <br />
              David Ausubel.
            </div>
          </div>
          <div className="w-full lg:w-[400px] flex justify-center mt-8 md:mt-0">
            <img
              src="/ausubel.jpg"
              alt="David Ausubel"
              className="w-full h-auto shadow-md"
            />
          </div>
        </div>
      </div>

      {/* Misión y Visión */}
      <div className="bg-white">
        <div className="container mx-auto p-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-20 mb-20">
            <div className="mx-auto bg-blue-50 shadow-md">
              <img
                src="/img1.jpg"
                alt="Misión"
                className="w-[900px] h-auto object-cover"
              />
              <div className="p-5">
                <div className="text-3xl text-blue-800 font-space-grotesk font-black">
                  Misión
                </div>
                <p className="text-gray-500 mt-3 font-bold font-space-grotesk text-lg">
                  Nuestra misión es proporcionar un entorno educativo inclusivo...
                </p>
              </div>
            </div>
            <div className="mx-auto bg-blue-50 shadow-md">
              <img
                src="/img1.jpg"
                alt="Visión"
                className="w-[900px] h-auto object-cover"
              />
              <div className="p-5">
                <div className="text-3xl text-blue-800 font-space-grotesk font-black">
                  Visión
                </div>
                <div className="text-gray-500 mt-3 font-bold font-space-grotesk text-lg">
                  Nuestra visión es ser un referente en educación innovadora...
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Nuestros Valores */}
      <div className="bg-white relative pt-20 -mb-10 pb-10">
        <div className="container mx-auto p-5">
          {/* Fondo */}
          <div className="absolute inset-0 bg-[url('/fondo_das.avif')] bg-cover bg-center invert z-0"></div>
          <div className="absolute inset-0 pointer-events-none bg-blue-500/80 z-0"></div>

          {/* Contenido */}
          <div className="relative z-10">
            <div className="text-5xl text-white font-space-grotesk font-black mb-20">
              Nuestros Valores
            </div>

            {/* Desktop */}
            <div className="hidden md:grid grid-cols-4 gap-4 mb-20">
              {valores.map((valor, index) => (
                <div key={index} className="bg-blue-50 shadow-md">
                  <img
                    src={valor.img}
                    alt={valor.titulo}
                    className="w-full h-40 object-cover mb-3"
                  />
                  <div className="text-xl text-blue-800 font-bold p-3 text-center">
                    {valor.titulo}
                  </div>
                  <p className="text-gray-600 p-3 font-space-grotesk font-bold text-justify">
                    {valor.descripcion}
                  </p>
                </div>
              ))}
            </div>

            {/* Móvil con flechas */}
            <div className="relative md:hidden">
              <div className="bg-blue-50 shadow-md">
                <img
                  src={valores[currentIndex].img}
                  alt={valores[currentIndex].titulo}
                  className="w-full h-40 object-cover mb-3"
                />
                <div className="text-xl text-blue-800 font-bold p-3 text-center">
                  {valores[currentIndex].titulo}
                </div>
                <p className="text-gray-600 p-3 font-space-grotesk font-bold text-justify">
                  {valores[currentIndex].descripcion}
                </p>
              </div>

              <button
                onClick={prevSlide}
                className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-blue-800 text-white p-2 rounded-full shadow-lg"
              >
                <ChevronLeftIcon className="w-6 h-6" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-blue-800 text-white p-2 rounded-full shadow-lg"
              >
                <ChevronRightIcon className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Nosotros;
