import React, { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import programaTransformacionImg from "../assets/images/programa_transformacion_1795658697004.jpg";
import {
  AmbientParticles,
  ButterflySvg,
  GoldDivider,
  Reveal,
  ScrollParallax,
} from "./Motifs";

const PROGRAM_DAYS = [
  {
    day: "Día 1",
    title: "Lo que cargo y no lo sabía",
    date: "Viernes 11 de diciembre",
    description: "Identificar qué sigo custodiando y por qué.",
  },
  {
    day: "Día 2",
    title: "Lo que creo",
    date: "Lunes 14 de diciembre",
    description: "Mirar las creencias que me hacen repetir el mismo año.",
  },
  {
    day: "Día 3",
    title: "Lo que suelto",
    date: "Martes 15 de diciembre",
    description:
      "Cierre del año con compasión, gratitud, reconocimiento de lo logrado y una visión para 2027.",
  },
];

function ProgramTimelineThread({
  children,
}: {
  children: React.ReactNode;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <div className="relative mt-14">
        <div
          aria-hidden="true"
          className="absolute left-6 sm:left-1/2 sm:-translate-x-px top-6 bottom-6 w-px bg-gradient-to-b from-[#D4AF37]/40 via-[#D4AF37]/80 to-[#D4AF37]/40"
        />
        {children}
      </div>
    );
  }

  return <ProgramTimelineThreadActive>{children}</ProgramTimelineThreadActive>;
}

function ProgramTimelineThreadActive({
  children,
}: {
  children: React.ReactNode;
}) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 78%", "end 65%"],
  });

  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div ref={timelineRef} className="relative mt-14">
      {/* Base muted golden line */}
      <div
        aria-hidden="true"
        className="absolute left-6 sm:left-1/2 sm:-translate-x-px top-6 bottom-6 w-px bg-[#D4AF37]/20"
      />

      {/* Scroll-driven luminous golden thread */}
      <motion.div
        aria-hidden="true"
        style={{ scaleY: lineScaleY }}
        className="origin-top absolute left-6 sm:left-1/2 sm:-translate-x-px top-6 bottom-6 w-px bg-gradient-to-b from-[#D4AF37]/60 via-[#D4AF37] to-[#F7C5D1]/80 shadow-[0_0_12px_rgba(212,175,55,0.45)]"
      />
      {children}
    </div>
  );
}

export function ProgramSection() {
  const prefersReduced = useReducedMotion();

  return (
    <motion.section
      id="programa"
      aria-labelledby="programa-heading"
      initial={prefersReduced ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden py-24 sm:py-32 bg-[#5B0D22] text-[#FFF8F3] scroll-mt-24"
    >
      {/* Diffused burgundy & golden butterflies backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={programaTransformacionImg}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-35 blur-[2px] scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#5B0D22]/85 via-[#5B0D22]/55 to-[#5B0D22]/90" />
      </div>

      {/* Subtle radial wine & gold glow ("Transformación") */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 20% 20%, rgba(212,175,55,0.12) 0%, transparent 45%), radial-gradient(circle at 80% 75%, rgba(247,197,209,0.12) 0%, transparent 50%)",
        }}
      />

      {/* Subtle golden particles & starlight glints drifting on scroll */}
      <ScrollParallax
        offset={55}
        className="pointer-events-none absolute inset-0"
      >
        <AmbientParticles variant="dark" />
      </ScrollParallax>

      {/* Fine-line gold butterfly accent */}
      <ScrollParallax
        offset={85}
        rotate={16}
        className="pointer-events-none absolute top-16 right-[7%]"
      >
        <div aria-hidden="true" className="text-[#D4AF37]/25 animate-butterfly">
          <ButterflySvg className="w-24 h-20 sm:w-32 sm:h-28" animated />
        </div>
      </ScrollParallax>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto">
          <p className="text-xs sm:text-sm tracking-[0.22em] uppercase text-[#F2E2C6]/85 mb-3">
            Transformación en tres encuentros
          </p>
          <h2
            id="programa-heading"
            className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] uppercase tracking-[0.08em] text-[#D4AF37]"
          >
            Qué vamos a trabajar
          </h2>
          <GoldDivider dark />
        </Reveal>

        {/* Vertical timeline with scroll-drawn golden thread & butterfly nodes */}
        <ProgramTimelineThread>

          <div className="space-y-10 sm:space-y-12">
            {PROGRAM_DAYS.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={item.day}
                  className="relative flex flex-col sm:flex-row sm:items-center"
                >
                  {/* Butterfly node blooming gently on scroll */}
                  <motion.div
                    aria-hidden="true"
                    initial={
                      prefersReduced
                        ? { opacity: 1, scale: 1 }
                        : { opacity: 0, scale: 0.5 }
                    }
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "0px 0px -80px 0px" }}
                    transition={{
                      duration: 0.75,
                      delay: 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute left-6 sm:left-1/2 -translate-x-1/2 top-7 sm:top-1/2 sm:-translate-y-1/2 z-10 flex items-center justify-center w-11 h-11 rounded-full bg-[#5B0D22] border border-[#D4AF37]/75 shadow-[0_0_24px_rgba(212,175,55,0.34)]"
                  >
                    <ButterflySvg className="w-5 h-5 text-[#D4AF37]" />
                  </motion.div>

                  {/* Card sliding softly from alternating side on desktop */}
                  <Reveal
                    delay={0.14}
                    variant={isEven ? "left" : "right"}
                    className={`pl-16 sm:pl-0 sm:w-[45%] ${
                      isEven
                        ? "sm:mr-auto sm:pr-6 sm:text-right"
                        : "sm:ml-auto sm:pl-6 sm:text-left"
                    }`}
                  >
                    <article className="glass-dark p-7 sm:p-8 transition-transform duration-300 hover:-translate-y-1">
                      <p className="font-display text-xs uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
                        {item.day} · {item.date}
                      </p>
                      <h3 className="font-display text-xl sm:text-2xl uppercase tracking-[0.04em] text-[#FFF8F3] mb-3">
                        {item.title}
                      </h3>
                      <p className="text-base text-[#F2E2C6]/90 leading-relaxed">
                        {item.description}
                      </p>
                    </article>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </ProgramTimelineThread>
      </div>
    </motion.section>
  );
}
