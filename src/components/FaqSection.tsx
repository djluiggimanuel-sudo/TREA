import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import {
  AmbientParticles,
  FloralCornerSvg,
  GoldDivider,
  Reveal,
  ScrollParallax,
} from "./Motifs";

const FAQ_ITEMS = [
  {
    id: "terapia",
    question: "¿Esto reemplaza una terapia?",
    answer:
      "No. Es un espacio educativo y de acompañamiento, no sustituye un proceso terapéutico.",
  },
  {
    id: "grabacion",
    question: "¿Qué pasa si no puedo asistir a uno de los encuentros?",
    answer: "Se te compartirá la grabación.",
  },
  {
    id: "pago",
    question: "¿Cómo puedo pagar?",
    answer: "A través del botón de pago de esta página.",
  },
  {
    id: "reprogramacion",
    question: "¿Qué pasa si el grupo no se completa?",
    answer: "Se reprogramará para el mes de enero de 2027.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReduced = useReducedMotion();

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <motion.section
      id="preguntas"
      aria-labelledby="preguntas-heading"
      initial={prefersReduced ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden py-24 sm:py-28 scroll-mt-24 bg-[#FFF8F3]"
      style={{
        background:
          "radial-gradient(ellipse 85% 65% at 85% 80%, rgba(247,197,209,0.28) 0%, #FFF8F3 58%, rgba(242,226,198,0.42) 100%)",
      }}
    >
      <AmbientParticles variant="light" />

      {/* Subtle floral accents ("Jardín del Alma") */}
      <ScrollParallax
        offset={48}
        className="pointer-events-none absolute top-0 left-0 opacity-60"
      >
        <div aria-hidden="true">
          <FloralCornerSvg className="w-36 h-36 sm:w-48 sm:h-48" />
        </div>
      </ScrollParallax>
      <ScrollParallax
        offset={-48}
        className="pointer-events-none absolute bottom-0 right-0 opacity-60"
      >
        <div aria-hidden="true" className="rotate-180">
          <FloralCornerSvg className="w-36 h-36 sm:w-48 sm:h-48" />
        </div>
      </ScrollParallax>

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-12">
          <p className="text-xs sm:text-sm tracking-[0.22em] uppercase text-[#5B0D22]/75 mb-3">
            Claridad antes de empezar
          </p>
          <h2
            id="preguntas-heading"
            className="font-display text-3xl sm:text-4xl uppercase tracking-[0.08em] text-[#5B0D22]"
          >
            Preguntas frecuentes
          </h2>
          <GoldDivider />
        </Reveal>

        <div className="space-y-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const buttonId = `faq-btn-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <Reveal key={item.id} delay={idx * 0.09} variant="up">
                <div className="glass-light-gold overflow-hidden transition-shadow duration-200 hover:shadow-[0_22px_48px_-18px_rgba(91,13,34,0.16)]">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(idx)}
                      className="w-full px-6 sm:px-8 py-5 sm:py-6 flex items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D4AF37]"
                    >
                      <span className="font-quote italic text-lg sm:text-xl text-[#5B0D22]">
                        {item.question}
                      </span>
                      <span
                        className={`shrink-0 w-9 h-9 rounded-full border border-[#D4AF37]/45 bg-[#FFF8F3]/60 flex items-center justify-center text-[#5B0D22] transition-transform duration-300 ${
                          isOpen ? "rotate-180" : "rotate-0"
                        }`}
                        aria-hidden="true"
                      >
                        <ChevronDown className="w-4 h-4 text-[#D4AF37]" />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={
                          prefersReduced
                            ? { opacity: 1 }
                            : { height: 0, opacity: 0 }
                        }
                        animate={
                          prefersReduced
                            ? { opacity: 1 }
                            : { height: "auto", opacity: 1 }
                        }
                        exit={
                          prefersReduced
                            ? { opacity: 0 }
                            : { height: 0, opacity: 0 }
                        }
                        transition={{
                          duration: 0.32,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 sm:px-8 pb-6 pt-1 border-t border-[#D4AF37]/20">
                          <p className="text-base text-[#5B0D22]/85 leading-relaxed">
                            {item.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
