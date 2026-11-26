import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const NAV_LINKS = [
  { href: "#programa", label: "Programa" },
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "#mercedes", label: "Mercedes" },
  { href: "#preguntas", label: "Preguntas" },
  { href: "#inscripcion", label: "Inscripción" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="fixed top-3 left-0 right-0 z-50 px-3 sm:px-6 lg:px-10 pointer-events-none">
      <div className="mx-auto max-w-6xl pointer-events-auto">
        <div className="glass-nav rounded-2xl px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-4 xl:gap-8">
          <a
            href="#inicio"
            onClick={(e) => handleLinkClick(e, "#inicio")}
            className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-lg"
            aria-label="Inicio — TREA"
          >
            <Logo variant="light" />
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-5 xl:gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="relative text-sm tracking-wide text-[#5B0D22]/85 hover:text-[#5B0D22] transition-colors duration-200 whitespace-nowrap shrink-0 py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#D4AF37] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#inscripcion"
              onClick={(e) => handleLinkClick(e, "#inscripcion")}
              className="hidden sm:inline-flex items-center justify-center btn-gold rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold tracking-wider uppercase whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B0D22]"
            >
              Quiero mi lugar
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#D4AF37]/35 bg-[#FFF8F3]/60 text-[#5B0D22] hover:bg-[#F7C5D1]/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu panel */}
        {menuOpen && (
          <nav
            id="mobile-nav-menu"
            aria-label="Menú móvil"
            className="lg:hidden mt-2 glass-nav rounded-2xl p-4 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="px-4 py-3 rounded-xl text-base text-[#5B0D22] hover:bg-[#F7C5D1]/25 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 mt-1 border-t border-[#D4AF37]/25">
              <a
                href="#inscripcion"
                onClick={(e) => handleLinkClick(e, "#inscripcion")}
                className="w-full inline-flex items-center justify-center btn-gold rounded-full px-6 py-3 text-sm font-semibold tracking-wider uppercase"
              >
                Quiero mi lugar
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
