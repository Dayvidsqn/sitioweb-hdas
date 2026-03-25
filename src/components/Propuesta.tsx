import { FaGlobeAmericas, FaHandsHelping} from 'react-icons/fa'
import { FaSchool } from 'react-icons/fa6'
import { IoIosBookmarks } from 'react-icons/io'

function Propuesta() {
    return (
        <div className="bg-white min-h-screen">
            {/*Propuesta Educativa*/}
            <div className="bg-blue-200">
                <div className="container mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 py-20">
                        <div className="py-5">
                            <p className="text-5xl text-blue-900 font-space-grotesk font-black mb-5">
                                Propuesta Educativa
                            </p>
                            <p className="text-gray-600 mb-3 text-lg font-space-grotesk">
                                Nuestra propuesta educativa se basa en un enfoque integral que busca desarrollar competencias y habilidades en nuestros estudiantes, fomentando su creatividad y pensamiento crítico. Ademas, promovemos un ambiente inclusivo y respetuoso, donde cada alumno pueda alcanzar su máximo potencial. 
                            </p>
                            <p className="text-gray-600 text-lg font-space-grotesk">
                                Creemos en la importancia de una educación inclusiva y personalizada, adaptada a las necesidades de cada alumno.
                            </p>
                        </div>
                        <div className="p-5">
                            <img
                                src="/img1.jpg"
                                alt="Propuesta Educativa"
                                className="w-full h-auto shadow-md"
                            />
                        </div>
                    </div>
                </div>
            </div>
            {/* Nivel Incial */}
            <div id="nivel-inicial" className="bg-white">
                <div className="container mx-auto py-20">
                    <p className="text-blue-700 font-black font-space-grotesk text-6xl">Nivel Inicial</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-20 mb-20">
                        <div className="flex flex-col justify-center">
                            <p className="font-space-grotesk text-lg">
                                En el nivel inicial, nos enfocamos en el desarrollo integral de los niños, fomentando su curiosidad y amor por el aprendizaje a través de actividades lúdicas y creativas. Nuestro objetivo es crear un ambiente seguro y estimulante donde los niños puedan explorar y descubrir el mundo que los rodea.
                            </p>
                            <img
                                src="/img1.jpg"
                                alt="Nivel Inicial"
                                className="w-full h-72 shadow-md"
                            >    
                            </img>
                        </div>
                        <div>
                            <div className="container relative mx-auto p-5 rounded-3xl shadow-lg">
                                {/* Fondo con la imagen invertida */}
                                <div className="absolute inset-0 bg-[url('/fondo_das2.avif')] rounded-3xl bg-cover bg-center invert"></div>
                                <div className="absolute inset-0 rounded-3xl pointer-events-none bg-yellow-500/90"></div>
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
                                <div className="absolute inset-0 rounded-3xl pointer-events-none bg-orange-400/90"></div>
                                <div className="relative z-10 text-white font-space-grotesk font-bold">
                                    <FaHandsHelping className='text-white size-15'/>
                                </div>
                                <div className="relative z-10 text-white font-space-grotesk font-bold text-2xl">
                                    Desarrollo humano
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
                                <div className="absolute inset-0 rounded-3xl pointer-events-none bg-orange-400/90"></div>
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
                                <div className="absolute inset-0 rounded-3xl pointer-events-none bg-yellow-500/90"></div>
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
                {/* Nivel Primaria */}
                <div id="nivel-inicial" className="container mx-auto p-5">
                    <p className="text-blue-700 font-black font-space-grotesk text-6xl">Nivel Primaria</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-20 mb-20">
                        <div className="flex flex-col justify-center">
                            <p className="font-space-grotesk text-lg">
                                En el nivel primaria, nos enfocamos en el desarrollo integral de los niños, fomentando su curiosidad y amor por el aprendizaje a través de actividades lúdicas y creativas. Nuestro objetivo es crear un ambiente seguro y estimulante donde los niños puedan explorar y descubrir el mundo que los rodea.
                            </p>
                            <img
                                src="/img1.jpg"
                                alt="Nivel Inicial"
                                className="w-full h-72 shadow-md"
                            >    
                            </img>
                        </div>
                        <div>
                            <div className="container relative mx-auto p-5 rounded-3xl shadow-lg">
                                {/* Fondo con la imagen invertida */}
                                <div className="absolute inset-0 bg-[url('/fondo_das2.avif')] rounded-3xl bg-cover bg-center invert"></div>
                                <div className="absolute inset-0 rounded-3xl pointer-events-none bg-blue-600/90"></div>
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
                                    Desarrollo humano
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
                                <div className="absolute inset-0 rounded-3xl pointer-events-none bg-blue-600/90"></div>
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
            </div>
        </div>
        
    );
}

export default Propuesta;