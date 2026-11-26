import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ButterflySvg,
  CyclePathSvg,
  GoldDivider,
  HeartLineSvg,
  LuzYAmorBackdrop,
  Reveal,
  ScrollParallax,
  StillFlameSvg,
  ThoughtRippleSvg,
} from "./Motifs";

const FAMILIAR_ITEMS = [
  {
    phrase: "“Hay alguien, o algo, en lo que piensas casi todos los días.”",
    Icon: ThoughtRippleSvg,
  },
  {
    phrase: "“Repasas lo que pasó y llegas siempre al mismo lugar.”",
    Icon: CyclePathSvg,
  },
  {
    phrase: "“Sientes que cada año repites lo mismo.”",
    Icon: ButterflySvg,
  },
  {
    phrase: "“Hay un miedo que te detiene y que ya casi no cuestionas.”",
    Icon: StillFlameSvg,
  },
];

export function FamiliarSection() {
  const prefersReduced = useReducedMotion();

  return (
    <motion.section
      aria-labelledby="familiar-heading"
      initial={prefersReduced ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden py-24 sm:py-32 bg-[#FFF8F3]"
    >
      <LuzYAmorBackdrop flipWaves />

      {/* Floating ambient orbs with scroll parallax */}
      <ScrollParallax
        offset={65}
        className="pointer-events-none absolute top-16 -right-20"
      >
        <div
          aria-hidden="true"
          className="w-80 h-80 rounded-full bg-[#F2E2C6]/45 blur-[95px] animate-float-slow"
        />
      </ScrollParallax>
      <ScrollParallax
        offset={-65}
        className="pointer-events-none absolute bottom-12 -left-24"
      >
        <div
          aria-hidden="true"
          className="w-96 h-96 rounded-full bg-[#F7C5D1]/35 blur-[100px] animate-float-slow-reverse"
        />
      </ScrollParallax>

      {/* Translucent decorative butterfly */}
      <ScrollParallax
        offset={80}
        rotate={-16}
        className="pointer-events-none absolute top-20 left-[10%]"
      >
        <div aria-hidden="true" className="text-[#5B0D22]/12 animate-butterfly">
          <ButterflySvg className="w-24 h-20" animated />
        </div>
      </ScrollParallax>

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto">
          <h2
            id="familiar-heading"
            className="font-display text-3xl sm:text-4xl uppercase tracking-[0.08em] text-[#5B0D22]"
          >
            ¿Te suena familiar?
          </h2>
          <GoldDivider />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {FAMILIAR_ITEMS.map(({ phrase, Icon }, idx) => (
            <Reveal
              key={phrase}
              delay={idx * 0.12}
              variant={idx % 2 === 0 ? "left" : "right"}
            >
              <article className="glass-light p-8 sm:p-10 h-full flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
                <div className="mb-6 inline-flex items-center justify-center w-12 h-12 rounded-2xl border border-[#D4AF37]/40 bg-[#FFF8F3]/60 text-[#5B0D22]">
                  <Icon className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <p className="font-quote italic text-xl sm:text-2xl text-[#5B0D22] leading-relaxed">
                  {phrase}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3} variant="bloom" className="mt-14 text-center">
          <div className="inline-flex items-center gap-3 glass-light-gold px-7 py-4">
            <HeartLineSvg className="w-5 h-5 text-[#D4AF37] shrink-0" />
            <p className="font-quote italic text-lg sm:text-xl text-[#5B0D22]">
              Si te reconoces en alguna, este espacio es para ti.
            </p>
          </div>
        </Reveal>
      </div>
    </motion.section>
  );
}
