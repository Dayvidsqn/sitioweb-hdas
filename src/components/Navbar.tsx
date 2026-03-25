import { useState } from "react";
import { FaFacebookF, FaWhatsapp, FaBars, FaTimes } from "react-icons/fa";

function Navbar({ onSelect }: { onSelect: (seccion: string) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Barra de navegación */}
      <nav className="bg-white shadow-xl fixed top-0 left-0 w-full z-50">
        <div className="flex items-center justify-between p-2">
          {/* Logo */}
          <button
            className="flex items-center pl-4"
            onClick={() => onSelect("inicio")}
          >
            <img src="/logo_web_das.png" alt="Logo" className="h-20" />
          </button>

          {/* Botón hamburguesa (solo en móviles) */}
          <div className="md:hidden pr-4">
            <button onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>

          {/* Menú principal (oculto en móviles) */}
          <ul className="hidden md:flex gap-10 text-l font-bold pr-10 items-center font-space-grotesk">
            <li>
              <button
                className="text-green-600 hover:text-blue-600"
                onClick={() => {onSelect("inicio"); window.scrollTo({ top: 0, behavior: "smooth" })}}
              >
                INICIO
              </button>
            </li>
            <li>
              <button
                className="text-green-600 hover:text-blue-600"
                onClick={() => {onSelect("nosotros"); window.scrollTo({ top: 0, behavior: "smooth" })}}
              >
                NOSOTROS
              </button>
            </li>
            <li>
              <button
                className="text-green-600 hover:text-blue-600"
                onClick={() => {onSelect("propuesta"); window.scrollTo({ top: 0, behavior: "smooth" })}}
              >
                PROPUESTA EDUCATIVA
              </button>
            </li>
            <li>
              <button
                className="text-green-600 hover:text-blue-600"
                onClick={() => {
                  onSelect("inicio"); // mostrar Inicio
                  window.scrollTo({ top: 0, behavior: "smooth" });
                  setTimeout(() => {
                    const mapSection = document.getElementById("section-map");
                    if (mapSection) {
                      mapSection.scrollIntoView({ behavior: "smooth" });
                    }
                  }, 300); // espera 300ms para que se renderice
                }}
              >
                ADMISION 2026
              </button>
            </li>
            <li>
              <a
                href="https://wa.me/51961230824"
                target="_blank"
                rel="noopener noreferrer"
                title="Contactar por WhatsApp"
              >
                <FaWhatsapp className="w-8 h-8 text-green-500 hover:text-green-600 transition" />
              </a>
            </li>
            <li>
              <a
                href="https://facebook.com/tuPagina"
                target="_blank"
                rel="noopener noreferrer"
                title="Contactar por Facebook"
              >
                <FaFacebookF className="w-7 h-7 text-blue-600 hover:text-blue-900 transition" />
              </a>
            </li>
          </ul>
        </div>

        {/* Menú desplegable (solo en móviles) */}
        {menuOpen && (
          <ul className="absolute top-full left-0 w-full flex flex-col gap-4 p-4 bg-white shadow-md md:hidden font-bold text-green-600 font-space-grotesk z-40">
            <li>
              <button 
              onClick={() => {onSelect("inicio"); setMenuOpen(false); window.scrollTo({ top: 0, behavior: "smooth" })}}
              
              >
                INICIO
              </button>
            </li>
            <li>
              <button 
              onClick={() => {onSelect("nosotros"); setMenuOpen(false); window.scrollTo({ top: 0, behavior: "smooth" })}}
              >
                NOSOTROS
              </button>
            </li>
            <li>
              <button 
              onClick={() => {onSelect("propuesta"); setMenuOpen(false); window.scrollTo({ top: 0, behavior: "smooth" })}}
              >
                PROPUESTA EDUCATIVA
              </button>
            </li>
            <li>
              <button 
              onClick={() => {
                onSelect("inicio"); // mostrar Inicio
                setMenuOpen(false); // cerrar menú
                setTimeout(() => {
                  const mapSection = document.getElementById("section-map");
                  if (mapSection) {
                    mapSection.scrollIntoView({ behavior: "smooth" });
                  }
                }, 300);
              }}  
              >
                ADMISION 2026
              </button>
            </li>
            <li className="flex gap-4">
              <a
                href="https://wa.me/51961230824"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp className="w-8 h-8 text-green-500 hover:text-green-600 transition" />
              </a>
              <a
                href="https://facebook.com/tuPagina"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFacebookF className="w-7 h-7 text-blue-600 hover:text-blue-900 transition" />
              </a>
            </li>
          </ul>
        )}
      </nav>

      {/* Separador para que el contenido no quede oculto detrás del nav fijo */}
      <div className="pt-24"></div>
    </>
  );
}

export default Navbar;