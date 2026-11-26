import React from "react";
import { Logo } from "./Logo";
import { AmbientParticles, GoldDivider, Reveal } from "./Motifs";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#5B0D22] text-[#FFF8F3] py-20 sm:py-24 border-t border-[#D4AF37]/30">
      {/* Golden aura behind centered emblem */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 26%, rgba(212,175,55,0.16) 0%, rgba(247,197,209,0.06) 35%, transparent 65%)",
        }}
      />

      <AmbientParticles variant="dark" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <Reveal variant="bloom">
          <Logo variant="dark" size="lg" />
        </Reveal>

        <Reveal delay={0.08} className="w-full max-w-2xl">
          <GoldDivider dark />

          <div className="glass-dark px-6 py-4 max-w-xl mx-auto">
            <p className="font-quote italic text-sm sm:text-base text-[#FFF8F3]/90 leading-relaxed">
              Este es un espacio educativo y de acompañamiento; no sustituye un proceso terapéutico.
            </p>
          </div>

          <p className="mt-8 text-xs text-[#F2E2C6]/65 tracking-[0.08em]">
            © {new Date().getFullYear()} TREA · Escuela de Terapia de Reintegración Espiritual en Amor
          </p>
        </Reveal>
      </div>
    </footer>
  );
}
