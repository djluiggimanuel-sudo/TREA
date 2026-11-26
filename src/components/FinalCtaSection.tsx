import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import cierreAmanecerImg from "../assets/images/cierre_amanecer_dorado_1795658698276.jpg";
import {
  AmbientParticles,
  ButterflySvg,
  GoldDivider,
  Reveal,
  ScrollParallax,
} from "./Motifs";

export function FinalCtaSection() {
  const prefersReduced = useReducedMotion();

  const scrollToForm = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const formEl = document.querySelector("#inscripcion");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <motion.section
      aria-labelledby="llamado-final-heading"
      initial={prefersReduced ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden py-24 sm:py-32 bg-[#5B0D22] text-[#FFF8F3]"
    >
      {/* Diffused golden-wine dawn reflection backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={cierreAmanecerImg}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-45 blur-[2px] scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#5B0D22]/80 via-[#5B0D22]/45 to-[#5B0D22]/90" />
      </div>

      {/* Golden aura & subtle light particles ("Transformación") */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 60% at 50% 50%, rgba(212,175,55,0.14) 0%, transparent 72%)",
        }}
      />

      <AmbientParticles variant="dark" />

      <ScrollParallax
        offset={72}
        rotate={-14}
        className="pointer-events-none absolute top-14 left-[12%]"
      >
        <div aria-hidden="true" className="text-[#D4AF37]/25 animate-butterfly">
          <ButterflySvg className="w-20 h-16" animated />
        </div>
      </ScrollParallax>
      <ScrollParallax
        offset={-72}
        rotate={14}
        className="pointer-events-none absolute bottom-12 right-[12%]"
      >
        <div aria-hidden="true" className="text-[#F7C5D1]/20 animate-butterfly">
          <ButterflySvg className="w-24 h-20" animated />
        </div>
      </ScrollParallax>

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        <Reveal variant="bloom">
          <div className="glass-dark p-10 sm:p-14">
            <h2
              id="llamado-final-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl uppercase tracking-[0.07em] text-[#D4AF37] leading-tight"
            >
              Cierra este año de otra manera.
            </h2>

            <GoldDivider dark />

            <p className="font-quote italic text-xl sm:text-2xl text-[#FFF8F3]/95 mb-8">
              Precio de lanzamiento hasta el lunes 30 de noviembre.
            </p>

            <a
              href="#inscripcion"
              onClick={scrollToForm}
              className="btn-gold inline-flex items-center justify-center rounded-full px-10 py-4 text-sm sm:text-base font-semibold tracking-[0.14em] uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF8F3]"
            >
              Quiero mi lugar
            </a>
          </div>
        </Reveal>
      </div>
    </motion.section>
  );
}
