import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { LAUNCH_DEADLINE_ISO } from "../config/constants";
import heroLuzImg from "../assets/images/hero_luz_amanecer_1795658696001.jpg";
import {
  ButterflySvg,
  GoldDivider,
  LuzYAmorBackdrop,
  Reveal,
  ScrollParallax,
} from "./Motifs";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

function computeTimeLeft(): TimeLeft {
  const target = new Date(LAUNCH_DEADLINE_ISO).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    expired: false,
  };
}

export function HeroSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => computeTimeLeft());
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeLeft(computeTimeLeft());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const scrollToForm = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const formEl = document.querySelector("#inscripcion");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <motion.section
      id="inicio"
      initial={prefersReduced ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28 bg-[#FFF8F3]"
    >
      {/* Diffused hero background artwork */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={heroLuzImg}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-55 blur-[3px] scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFF8F3]/60 via-[#FFF8F3]/45 to-[#FFF8F3]/95" />
      </div>

      <LuzYAmorBackdrop />

      {/* Organic floating orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-28 w-[26rem] h-[26rem] rounded-full bg-[#F7C5D1]/35 blur-[110px] animate-float-slow-reverse"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -left-16 w-80 h-80 rounded-full bg-[#F2E2C6]/55 blur-[95px] animate-float-slow"
      />

      {/* Decorative translucent floating butterflies with gentle scroll parallax */}
      <ScrollParallax
        offset={75}
        rotate={14}
        className="pointer-events-none absolute top-32 right-[8%] sm:right-[14%]"
      >
        <div aria-hidden="true" className="text-[#D4AF37]/30 animate-butterfly">
          <ButterflySvg className="w-20 h-18 sm:w-28 sm:h-24" animated />
        </div>
      </ScrollParallax>
      <ScrollParallax
        offset={-65}
        rotate={-12}
        className="pointer-events-none hidden md:block absolute bottom-24 left-[7%]"
      >
        <div aria-hidden="true" className="text-[#5B0D22]/15 animate-butterfly">
          <ButterflySvg className="w-20 h-16" animated />
        </div>
      </ScrollParallax>

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <Reveal>
          <p className="text-xs sm:text-sm tracking-[0.22em] uppercase text-[#5B0D22]/80 font-medium mb-5">
            Inmersión en vivo de 3 días · TREA
          </p>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl uppercase tracking-[0.06em] text-[#5B0D22] leading-[1.15] max-w-4xl mx-auto">
            Lo que no te vas a llevar al 2027
          </h1>

          <p className="mt-6 font-quote italic text-xl sm:text-2xl text-[#5B0D22]/90 max-w-2xl mx-auto leading-relaxed">
            Tres encuentros para soltar lo que cargas y cerrar el año con más calma.
          </p>

          <p className="mt-5 text-sm sm:text-base font-medium tracking-wide text-[#5B0D22]">
            📅 Viernes 11, lunes 14 y martes 15 de diciembre · En vivo
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          {/* Highlighted glass tag + Primary CTA */}
          <div className="mt-8 flex flex-col items-center gap-6">
            <div className="glass-light-gold px-6 py-3 inline-block max-w-xl">
              <p className="text-sm sm:text-base font-medium text-[#5B0D22]">
                {timeLeft.expired
                  ? "Precio vigente: $30 USD ($100.000 COP)"
                  : "Precio de lanzamiento: $20 USD hasta el lunes 30 de noviembre"}
              </p>
            </div>

            <a
              href="#inscripcion"
              onClick={scrollToForm}
              className="btn-gold inline-flex items-center justify-center rounded-full px-10 py-4 text-sm sm:text-base font-semibold tracking-[0.14em] uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B0D22] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF8F3]"
            >
              Quiero mi lugar
            </a>
          </div>
        </Reveal>

        {/* Key Details Glass Card */}
        <Reveal delay={0.18}>
          <div className="mt-10 glass-light px-6 sm:px-10 py-6 max-w-3xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 text-sm text-[#5B0D22]/85">
              <div className="flex flex-col items-center justify-center">
                <span className="font-display text-xs tracking-widest uppercase text-[#5B0D22] mb-1">
                  Modalidad
                </span>
                <span>3 encuentros en vivo por internet</span>
              </div>
              <div className="flex flex-col items-center justify-center sm:border-l sm:border-[#D4AF37]/30 sm:pl-4">
                <span className="font-display text-xs tracking-widest uppercase text-[#5B0D22] mb-1">
                  Duración
                </span>
                <span>90 minutos cada día</span>
              </div>
              <div className="flex flex-col items-center justify-center lg:border-l lg:border-[#D4AF37]/30 lg:pl-4">
                <span className="font-display text-xs tracking-widest uppercase text-[#5B0D22] mb-1">
                  Horario
                </span>
                <span>7 p. m. hora Colombia, Perú y Ecuador</span>
              </div>
              <div className="flex flex-col items-center justify-center sm:border-l sm:border-[#D4AF37]/30 sm:pl-4">
                <span className="font-display text-xs tracking-widest uppercase text-[#5B0D22] mb-1">
                  Plataforma
                </span>
                <span>Google Meet</span>
              </div>
            </div>
          </div>
        </Reveal>

        <GoldDivider />

        {/* Countdown & Pricing */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch max-w-4xl mx-auto text-left">
          {/* Countdown card (automatically hidden when expired) */}
          {!timeLeft.expired && (
            <Reveal delay={0.22} className="lg:col-span-6 flex">
              <div className="glass-light-gold p-6 sm:p-8 w-full flex flex-col justify-center text-center">
                <p className="font-display text-xs sm:text-sm uppercase tracking-[0.18em] text-[#5B0D22] mb-5">
                  El precio de lanzamiento termina en
                </p>

                <div
                  className="grid grid-cols-4 gap-2 sm:gap-3"
                  role="timer"
                  aria-live="off"
                  aria-label="Cuenta regresiva hasta el lunes 30 de noviembre de 2026"
                >
                  {[
                    { value: pad(timeLeft.days), label: "Días" },
                    { value: pad(timeLeft.hours), label: "Horas" },
                    { value: pad(timeLeft.minutes), label: "Minutos" },
                    { value: pad(timeLeft.seconds), label: "Segundos" },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className="rounded-2xl bg-[#FFF8F3]/65 border border-[#D4AF37]/35 py-3 px-2 flex flex-col items-center justify-center"
                    >
                      <span className="font-display text-2xl sm:text-3xl font-semibold text-[#5B0D22] tabular-nums">
                        {unit.value}
                      </span>
                      <span className="mt-1 text-[11px] uppercase tracking-wider text-[#5B0D22]/75">
                        {unit.label}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="mt-4 text-xs text-[#5B0D22]/75">
                  Lunes 30 de noviembre de 2026 · 11:59 p. m. hora Colombia (UTC-5)
                </p>
              </div>
            </Reveal>
          )}

          {/* Pricing Card */}
          <Reveal
            delay={0.26}
            className={`${timeLeft.expired ? "lg:col-span-12 max-w-2xl mx-auto" : "lg:col-span-6"} flex w-full`}
          >
            <div className="glass-light p-6 sm:p-8 w-full flex flex-col justify-center">
              <h2 className="font-display text-sm uppercase tracking-[0.18em] text-[#5B0D22] mb-4">
                Inversión
              </h2>

              <div className="space-y-4">
                <div
                  className={`rounded-2xl p-4 transition-colors ${
                    !timeLeft.expired
                      ? "bg-[#FFF8F3]/70 border border-[#D4AF37]/45"
                      : "bg-[#FFF8F3]/35 border border-[#5B0D22]/10 opacity-65"
                  }`}
                >
                  <p
                    className={`text-sm sm:text-base text-[#5B0D22] leading-relaxed ${
                      timeLeft.expired ? "line-through" : "font-medium"
                    }`}
                  >
                    <span className="font-semibold">Precio de lanzamiento:</span>{" "}
                    $20 USD (≈ $70.000 COP para quienes pagan desde Colombia), hasta el lunes 30 de noviembre a las 11:59 p. m. hora Colombia.
                  </p>
                </div>

                <div
                  className={`rounded-2xl p-4 transition-colors ${
                    timeLeft.expired
                      ? "bg-[#FFF8F3]/80 border border-[#D4AF37]/65 shadow-sm"
                      : "bg-[#FFF8F3]/40 border border-[#FFF8F3]/60"
                  }`}
                >
                  <p
                    className={`text-sm sm:text-base leading-relaxed ${
                      timeLeft.expired
                        ? "text-[#5B0D22] font-semibold"
                        : "text-[#5B0D22]/85"
                    }`}
                  >
                    <span className="font-semibold text-[#5B0D22]">
                      Precio posterior:
                    </span>{" "}
                    $30 USD ($100.000 COP).
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </motion.section>
  );
}
