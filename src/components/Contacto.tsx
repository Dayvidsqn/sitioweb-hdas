import { FaMapLocationDot, FaWhatsapp } from 'react-icons/fa6'

function Contacto() {
    return (
        <div id="section-map" className="relative mx-auto mt-20 p-5 shadow-lg">
        {/* Fondo */}
        <div className="absolute inset-0 bg-[url('/fondo_das.avif')] bg-cover bg-center invert"></div>
        <div className="absolute inset-0 pointer-events-none bg-blue-500/80"></div>

        {/* Contenido */}
        <div className="mx-auto sm:p-5 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            
            {/* Mapa */}
            <div className="text-center text-white font-space-grotesk font-bold text-2xl justify-center flex flex-col -mt-30">
                <div className='text-5xl text-center pl-5 font-black font-space-grotesk'>
                    UBICANOS
                </div>
                <div className="flex gap-3">
                    <FaMapLocationDot className="text-red-500 w-10 h-10 flex-shrink-0" />
                    <span className="flex flex-col justify-center">
                        Prog. Villa Santander Mz. B lote 16-18 Punchauca - Carabayllo
                    </span>
                </div>
                
                <div className="flex gap-3">
                    <FaWhatsapp className="text-green-400 size-10" />
                    <span className="flex flex-col justify-center">961 230 824</span>
                </div>

                <div className="mt-3 w-full h-[400px] sm:h-[400px] lg:h-[600px]">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d2029.1891052069989!2d-77.00106353743664!3d-11.830504293205703!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1ses-419!2spe!4v1755052902967!5m2!1ses-419!2spe"
                    className="w-full h-full rounded-lg"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
                </div>
            </div>

            {/* Formulario */}
            <div className="text-center text-white font-space-grotesk font-bold text-2xl mt-3">
                <div className="w-full" style={{ overflow: "hidden" }}>
                <iframe
                    src="https://docs.google.com/forms/d/e/1FAIpQLSeVQju4Xoim4R1HNM2Q56Qc0orU13ouDlE0YlKGvXNlAQbk9w/viewform?embedded=true"
                    className="w-full rounded-lg"
                    style={{ height: "930px", border: 0 }}
                    scrolling="no"
                    frameBorder="0"
                    marginHeight={0}
                    marginWidth={0}
                >
                    Loading…
                </iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
}

export default Contacto;

