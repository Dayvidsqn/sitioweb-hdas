import { FaWhatsapp } from "react-icons/fa";
import { FaMapLocationDot } from "react-icons/fa6";

function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8 mt-10 shadow-inner">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        {/* Logo o Nombre */}
        <div className="mb-4 md:mb-0">
          <img src="/logo_footer.png" alt="Logo" className="h-16" />
        </div>

        {/* Enlaces rápidos */}
        <div className="text-white font-space-grotesk">
          <div>
            <div className="font-bold text-lg mb-2">Sede Lima - Carabayllo - Punchauca</div>
            <div>
              <FaWhatsapp className="inline-block mr-2 text-white size-10" />
              <div className="inline-block font-black"> 961 230 824</div>
            </div>
            <div>
              <FaMapLocationDot className="inline-block mr-2 text-white size-10" />
              <div className="inline-block font-black"> Programa Villa Santander Mz. B lote 16-18, Punchauca - Carabayllo </div>
            </div>
          </div>
        </div>

        {/* Derechos reservados */}
        <div className="mt-4 md:mt-0 text-sm text-gray-400">
          © {new Date().getFullYear()} High David Ausubel School. Todos los derechos reservados. <br/><br /> <br/><p className="text-right">by ikigai</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
