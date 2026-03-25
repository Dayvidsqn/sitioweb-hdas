// src/components/IconosFlotantes.tsx
// import { FaWhatsapp, FaFacebookF, FaTiktok } from "react-icons/fa";

function Icons() {
    return (
        <div className="fixed bottom-4 right-4 flex flex-col gap-3 z-50">
            {/* Ícono flotante de WhatsApp */}
            <a
                href="https://wa.me/+51961230824"
                target="_blank"
                rel="noopener noreferrer"

                >
                <img src="/wp-icon.png" alt="WhatsApp" className="h-20 w-20" />
            </a>
            <a
                href="https://facebook.com/tuPagina"
                target="_blank"
                rel="noopener noreferrer"

                >
                <img src="/facebook-icon.png" alt="Facebook" className="h-20 w-20" />
            </a>
            <a
                href="https://www.tiktok.com/@i.e.p.h.d.a.s.de?lang=es"
                target="_blank"
                rel="noopener noreferrer"

                >
                <img src="/tiktok-icon.png" alt="TikTok" className="h-20 w-20 rounded-full" />
            </a>
        </div>
    );
}

export default Icons;
