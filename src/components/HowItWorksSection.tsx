import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Calendar, Clock, PlayCircle, Users } from "lucide-react";
import espacioCalmaImg from "../assets/images/espacio_calma_trea_1795658698819.jpg";
import {
  AmbientParticles,
  FloralCornerSvg,
  GoldDivider,
  Reveal,
  ScrollParallax,
} from "./Motifs";

const HOW_IT_WORKS_ITEMS = [
  {
    text: "Tres encuentros en vivo, de aproximadamente 90 minutos.",
    Icon: Clock,
  },
  {
    text: "Ejercicios sencillos y a tu ritmo; nadie está obligada/o a compartir nada.",
    Icon: Calendar,
  },
  {
    text: "Un grupo pequeño y cálido, acompañado por Mercedes.",
    Icon: Users,
  },
  {
    text: "Acceso a la grabación.",
    Icon: PlayCircle,
  },
];

export function HowItWorksSection() {
  const prefersReduced = useReducedMotion();

  return (
    <motion.section
      id="como-funciona"
      aria-labelledby="como-funciona-heading"
      initial={prefersReduced ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden py-24 sm:py-32 scroll-mt-24 bg-[#FFF8F3]"
    >
      {/* Base warm ivory & soft rose gradient overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 88% 15%, rgba(247,197,209,0.28) 0%, transparent 55%), radial-gradient(ellipse 75% 55% at 12% 85%, rgba(242,226,198,0.42) 0%, transparent 55%)",
        }}
      />

      <AmbientParticles variant="light" />

      {/* Floral/petal corners drifting softly on scroll */}
      <ScrollParallax
        offset={52}
        rotate={-8}
        className="pointer-events-none absolute top-0 left-0 opacity-75"
      >
        <div aria-hidden="true">
          <FloralCornerSvg className="w-36 h-36 sm:w-52 sm:h-52" />
        </div>
      </ScrollParallax>
      <ScrollParallax
        offset={-52}
        rotate={8}
        className="pointer-events-none absolute bottom-0 right-0 opacity-75"
      >
        <div aria-hidden="true" className="rotate-180">
          <FloralCornerSvg className="w-36 h-36 sm:w-52 sm:h-52" />
        </div>
      </ScrollParallax>

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto">
          <p className="text-xs sm:text-sm tracking-[0.22em] uppercase text-[#5B0D22]/75 mb-3">
            Un espacio cuidado para ti
          </p>
          <h2
            id="como-funciona-heading"
            className="font-display text-3xl sm:text-4xl uppercase tracking-[0.08em] text-[#5B0D22]"
          >
            Cómo funciona
          </h2>
          <GoldDivider />
        </Reveal>

        {/* Editorial visual card showcasing the calm home sanctuary atmosphere */}
        <Reveal delay={0.08} variant="bloom" className="mt-10">
          <div className="glass-light-gold p-3 sm:p-4 overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
              <div className="md:col-span-7 aspect-[16/9] rounded-2xl overflow-hidden border border-[#D4AF37]/30">
                <img
                  src={espacioCalmaImg}
                  alt="Espacio tranquilo con cuaderno, té cálido y rosas para vivir los encuentros en calma"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="md:col-span-5 px-3 sm:px-5 py-2 md:py-4 text-center md:text-left">
                <p className="text-xs uppercase tracking-[0.2em] text-[#5B0D22]/70 mb-2">
                  Tu momento de pausa
                </p>
                <p className="font-quote italic text-xl sm:text-2xl text-[#5B0D22] leading-relaxed">
                  Un encuentro íntimo desde la calma de tu propio espacio, para pausar, escribir y mirarte con compasión.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {HOW_IT_WORKS_ITEMS.map(({ text, Icon }, idx) => (
            <Reveal key={text} delay={idx * 0.11} variant="bloom">
              <div className="glass-light-gold p-7 h-full flex flex-col items-center text-center transition-transform duration-300 hover:-translate-y-1">
                <div className="mb-5 w-12 h-12 rounded-2xl border border-[#D4AF37]/45 bg-[#FFF8F3]/75 flex items-center justify-center">
                  <Icon
                    className="w-5 h-5 text-[#D4AF37]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>
                <p className="text-base text-[#5B0D22]/85 leading-relaxed">
                  {text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
