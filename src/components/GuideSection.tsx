import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  AmbientParticles,
  ButterflySvg,
  FloralCornerSvg,
  GoldDivider,
  LotusSvg,
  Reveal,
  ScrollParallax,
} from "./Motifs";

const DEFAULT_MERCEDES_PHOTO =
  "/assets/aistudio/Retrato_luminoso_de_mujer_sonriente_31dac884.png";

interface GuideSectionProps {
  /**
   * Para reemplazar la fotografía de Mercedes Castañeda,
   * pasa la URL aquí o actualiza DEFAULT_MERCEDES_PHOTO.
   */
  photoUrl?: string;
}

export function GuideSection({
  photoUrl = DEFAULT_MERCEDES_PHOTO,
}: GuideSectionProps) {
  const prefersReduced = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  return (
    <motion.section
      id="mercedes"
      aria-labelledby="mercedes-heading"
      initial={prefersReduced ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden py-24 sm:py-28 scroll-mt-24 bg-[#FFF8F3]"
      style={{
        background:
          "radial-gradient(ellipse 80% 70% at 20% 25%, rgba(242,226,198,0.45) 0%, #FFF8F3 55%, rgba(247,197,209,0.28) 100%)",
      }}
    >
      <AmbientParticles variant="light" />

      {/* Floral corners ("Jardín del Alma") with subtle scroll parallax */}
      <ScrollParallax
        offset={48}
        className="pointer-events-none absolute top-0 right-0 opacity-65"
      >
        <div aria-hidden="true" className="rotate-90">
          <FloralCornerSvg className="w-36 h-36 sm:w-48 sm:h-48" />
        </div>
      </ScrollParallax>
      <ScrollParallax
        offset={-48}
        className="pointer-events-none absolute bottom-0 left-0 opacity-65"
      >
        <div aria-hidden="true" className="-rotate-90">
          <FloralCornerSvg className="w-36 h-36 sm:w-48 sm:h-48" />
        </div>
      </ScrollParallax>

      {/* Floating gentle orb */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] rounded-full bg-[#F7C5D1]/35 blur-[110px]"
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-10">
          <p className="text-xs sm:text-sm tracking-[0.22em] uppercase text-[#5B0D22]/75 mb-3">
            Acompañamiento cercano
          </p>
          <h2
            id="mercedes-heading"
            className="font-display text-3xl sm:text-4xl uppercase tracking-[0.08em] text-[#5B0D22]"
          >
            Quién te acompaña
          </h2>
          <GoldDivider />
        </Reveal>

        <Reveal delay={0.12} variant="bloom">
          <div className="glass-light-gold p-8 sm:p-12 md:p-14 flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12">
            {/* Circular golden frame — easy-to-replace portrait slot */}
            <div className="relative shrink-0 md:mt-2">
              <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-full p-2 border border-[#D4AF37]/70 bg-gradient-to-br from-[#FFF8F3]/80 via-[#F2E2C6]/60 to-[#F7C5D1]/60 shadow-[0_18px_40px_-14px_rgba(91,13,34,0.2)]">
                <div className="w-full h-full rounded-full overflow-hidden border border-[#D4AF37]/45 bg-gradient-to-b from-[#FFF8F3] via-[#F2E2C6]/70 to-[#F7C5D1]/65 flex flex-col items-center justify-center text-center">
                  {photoUrl && !imgError ? (
                    <img
                      src={photoUrl}
                      alt="Mercedes Castañeda, Mentora en Integración Espiritual y Fundadora de TREA"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover object-[50%_15%]"
                    />
                  ) : (
                    <div className="p-4 flex flex-col items-center justify-center gap-2 text-[#5B0D22]">
                      <LotusSvg className="w-12 h-12 text-[#D4AF37]" />
                      <span className="font-display text-xs tracking-[0.22em] uppercase text-[#5B0D22]/85">
                        MC
                      </span>
                      <span className="text-[11px] text-[#5B0D22]/65 tracking-wide">
                        Espacio para retrato
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div
                aria-hidden="true"
                className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full glass-light border border-[#D4AF37]/50 flex items-center justify-center"
              >
                <ButterflySvg className="w-5 h-5 text-[#D4AF37]" />
              </div>
            </div>

            <div className="text-center md:text-left">
              <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-[0.06em] text-[#5B0D22] mb-2">
                Mercedes Castañeda
              </h3>
              <p className="text-xs sm:text-sm tracking-[0.14em] uppercase text-[#5B0D22]/75 font-semibold mb-6">
                Mentora en Integración Espiritual | Fundadora de TREA
              </p>

              <div className="space-y-4 text-base sm:text-[17px] text-[#5B0D22]/90 leading-relaxed">
                <p>
                  Mercedes Castañeda es mentora en integración espiritual, coach emocional y creadora de TREA (Terapia de Reintegración Espiritual en Amor), una propuesta que integra herramientas terapéuticas, conciencia y espiritualidad para acompañar procesos de transformación personal.
                </p>
                <p>
                  Con formación en mentoría, coaching y Terapia de Reprocesamiento Generativo (TRG), y como estudiante de Un Curso de Milagros, orienta su trabajo hacia el perdón, el amor y el cambio de percepción como caminos para descubrir nuevas maneras de vivir.
                </p>
                <p>
                  Su propósito es contribuir a la formación de terapeutas y al desarrollo de espacios de acompañamiento donde cada persona pueda reconocerse más allá de su historia y aprender a ver de otra manera.
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-[#D4AF37]/30">
                <p className="font-quote italic text-lg sm:text-xl text-[#5B0D22] leading-relaxed">
                  <span className="not-italic font-semibold text-xs sm:text-sm tracking-[0.14em] uppercase text-[#5B0D22]/75 mr-2">
                    Su filosofía:
                  </span>
                  Enseña amor, porque eso es lo que eres.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </motion.section>
  );
}
