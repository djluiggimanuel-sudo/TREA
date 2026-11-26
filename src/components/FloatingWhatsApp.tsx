import React from "react";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_NUMBER } from "../config/constants";

export function FloatingWhatsApp() {
  const questionText = encodeURIComponent(
    "Hola, tengo una pregunta sobre la inmersión de 3 días."
  );
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${questionText}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hacer una pregunta por WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 rounded-full px-4 sm:px-5 py-3 bg-[#FFF8F3]/85 backdrop-blur-xl border border-[#D4AF37]/65 text-[#5B0D22] shadow-[0_14px_34px_-10px_rgba(91,13,34,0.28)] hover:bg-[#FFF8F3] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
    >
      <MessageCircle
        className="w-5 h-5 text-[#D4AF37] shrink-0"
        strokeWidth={1.75}
        aria-hidden="true"
      />
      <span className="hidden sm:inline text-xs font-semibold tracking-wider uppercase whitespace-nowrap">
        ¿Tienes dudas?
      </span>
    </a>
  );
}
