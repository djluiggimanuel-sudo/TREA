import React, { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

interface IconProps {
  className?: string;
}

export function ButterflySvg({
  className = "w-7 h-7",
  animated = false,
}: IconProps & { animated?: boolean }) {
  return (
    <svg
      viewBox="0 0 64 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} ${animated ? "animate-wings" : ""}`}
      aria-hidden="true"
    >
      {/* Left upper wing */}
      <path
        d="M31.5 26C26 14 14 6 6.5 10.5C2 13.2 3.5 24 12.5 28.5C18.5 31.5 26.5 30 31.5 27.5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right upper wing */}
      <path
        d="M32.5 26C38 14 50 6 57.5 10.5C62 13.2 60.5 24 51.5 28.5C45.5 31.5 37.5 30 32.5 27.5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Left lower wing */}
      <path
        d="M31.5 28.5C25.5 31 14 33 13 41C12.2 47 20 49 26 44C29.5 41 31 35 31.8 30"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right lower wing */}
      <path
        d="M32.5 28.5C38.5 31 50 33 51 41C51.8 47 44 49 38 44C34.5 41 33 35 32.2 30"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Delicate inner wing veins */}
      <path
        d="M27 23C22 17 15 14 11 15.5M37 23C42 17 49 14 53 15.5"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeLinecap="round"
        opacity="0.65"
      />
      {/* Body & antennae */}
      <path
        d="M32 16V41"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M31.5 16C30 11 27.5 8.5 25 7.5M32.5 16C34 11 36.5 8.5 39 7.5"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LotusSvg({ className = "w-7 h-7" }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M24 8C20 15 19 23 24 31C29 23 28 15 24 8Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 31C16 29 11 23 11 14C16 15.5 20.5 20.5 24 31Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 31C32 29 37 23 37 14C32 15.5 27.5 20.5 24 31Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 32C15 33 8 29 6 22C11.5 22 17.5 25.5 24 32Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 32C33 33 40 29 42 22C36.5 22 30.5 25.5 24 32Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 37H36"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

export function HeartLineSvg({ className = "w-7 h-7" }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M24 39C24 39 9 29.5 9 18.5C9 13.5 13 10 17.5 10C20.6 10 23 11.8 24 14C25 11.8 27.4 10 30.5 10C35 10 39 13.5 39 18.5C39 29.5 24 39 24 39Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 19C16 16.5 18 14.5 20.5 14.5"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.65"
      />
    </svg>
  );
}

export function ThoughtRippleSvg({ className = "w-7 h-7" }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="24"
        cy="24"
        r="14"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeDasharray="3 3"
      />
      <circle
        cx="24"
        cy="24"
        r="8.5"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <circle cx="24" cy="24" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function CyclePathSvg({ className = "w-7 h-7" }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M13 21C14.5 14.5 20.2 10 27 10C34.7 10 41 16.3 41 24C41 31.7 34.7 38 27 38C21.6 38 16.9 34.9 14.6 30.3"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M18 20L12.8 22.2L10.5 17"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M27 17V24L31.5 27"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.75"
      />
    </svg>
  );
}

export function StillFlameSvg({ className = "w-7 h-7" }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M24 9C24 9 34 19 34 27.5C34 33 29.5 37.5 24 37.5C18.5 37.5 14 33 14 27.5C14 19 24 9 24 9Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 21C24 21 28.5 25.5 28.5 29.5C28.5 32 26.5 34 24 34C21.5 34 19.5 32 19.5 29.5C19.5 25.5 24 21 24 21Z"
        stroke="currentColor"
        strokeWidth="1.1"
        opacity="0.7"
      />
    </svg>
  );
}

export function FloralCornerSvg({ className = "w-44 h-44" }: IconProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Soft rose petals & botanical arcs */}
      <path
        d="M12 12C52 16 86 42 96 86C52 78 24 50 12 12Z"
        fill="#F7C5D1"
        fillOpacity="0.32"
        stroke="#D4AF37"
        strokeOpacity="0.4"
        strokeWidth="0.9"
      />
      <path
        d="M12 12C18 62 46 96 92 108C76 62 48 30 12 12Z"
        fill="#F2E2C6"
        fillOpacity="0.36"
        stroke="#D4AF37"
        strokeOpacity="0.35"
        strokeWidth="0.9"
      />
      <path
        d="M36 16C76 12 118 26 144 58C104 62 66 46 36 16Z"
        fill="#F7C5D1"
        fillOpacity="0.22"
        stroke="#D4AF37"
        strokeOpacity="0.32"
        strokeWidth="0.85"
      />
      <path
        d="M16 42C14 84 30 124 64 152C68 112 50 72 16 42Z"
        fill="#F7C5D1"
        fillOpacity="0.2"
        stroke="#D4AF37"
        strokeOpacity="0.3"
        strokeWidth="0.85"
      />
      {/* Botanical stem line */}
      <path
        d="M8 8C48 48 88 94 128 158"
        stroke="#D4AF37"
        strokeOpacity="0.38"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <circle cx="132" cy="164" r="2.5" fill="#D4AF37" fillOpacity="0.45" />
      <circle cx="152" cy="64" r="2" fill="#D4AF37" fillOpacity="0.4" />
    </svg>
  );
}

export function GoldDivider({
  dark = false,
  withButterfly = true,
}: {
  dark?: boolean;
  withButterfly?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const lineColor = dark
    ? "from-transparent via-[#D4AF37]/50 to-transparent"
    : "from-transparent via-[#D4AF37]/60 to-transparent";

  if (prefersReduced) {
    return (
      <div
        className="flex items-center justify-center gap-4 my-6"
        aria-hidden="true"
      >
        <div className={`h-px w-20 sm:w-28 bg-gradient-to-r ${lineColor}`} />
        {withButterfly ? (
          <ButterflySvg className="w-6 h-5 text-[#D4AF37]/80" />
        ) : (
          <span className="h-1.5 w-1.5 rotate-45 border border-[#D4AF37]/70" />
        )}
        <div className={`h-px w-20 sm:w-28 bg-gradient-to-r ${lineColor}`} />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -70px 0px" }}
      transition={{ duration: 0.65 }}
      className="flex items-center justify-center gap-4 my-6"
      aria-hidden="true"
    >
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "0px 0px -70px 0px" }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className={`origin-right h-px w-20 sm:w-28 bg-gradient-to-r ${lineColor}`}
      />
      <motion.div
        initial={{ scale: 0.65, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: "0px 0px -70px 0px" }}
        transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      >
        {withButterfly ? (
          <ButterflySvg className="w-6 h-5 text-[#D4AF37]/85" />
        ) : (
          <span className="block h-1.5 w-1.5 rotate-45 border border-[#D4AF37]/75" />
        )}
      </motion.div>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "0px 0px -70px 0px" }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className={`origin-left h-px w-20 sm:w-28 bg-gradient-to-r ${lineColor}`}
      />
    </motion.div>
  );
}

type RevealVariant = "up" | "bloom" | "left" | "right";

export function Reveal({
  children,
  className = "",
  delay = 0,
  variant = "up",
  duration = 0.95,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: RevealVariant;
  duration?: number;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const initialStates: Record<
    RevealVariant,
    { opacity: number; x?: number; y?: number; scale?: number; filter: string }
  > = {
    up: { opacity: 0, y: 40, filter: "blur(5px)" },
    bloom: { opacity: 0, y: 24, scale: 0.93, filter: "blur(5px)" },
    left: { opacity: 0, x: -36, filter: "blur(4px)" },
    right: { opacity: 0, x: 36, filter: "blur(4px)" },
  };

  return (
    <motion.div
      initial={initialStates[variant]}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
      }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ScrollParallaxActive({
  children,
  className = "",
  offset = 36,
  rotate = 0,
}: {
  children: React.ReactNode;
  className?: string;
  offset?: number;
  rotate?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 24,
    restDelta: 0.001,
  });

  const y = useTransform(smoothProgress, [0, 1], [-offset, offset]);
  const r = useTransform(smoothProgress, [0, 1], [-rotate, rotate]);

  return (
    <motion.div ref={ref} style={{ y, rotate: r }} className={className}>
      {children}
    </motion.div>
  );
}

export function ScrollParallax({
  children,
  className = "",
  offset = 36,
  rotate = 0,
}: {
  children: React.ReactNode;
  className?: string;
  offset?: number;
  rotate?: number;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <ScrollParallaxActive className={className} offset={offset} rotate={rotate}>
      {children}
    </ScrollParallaxActive>
  );
}

function ScrollProgressBarActive() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[60] pointer-events-none bg-gradient-to-r from-[#D4AF37]/40 via-[#D4AF37] to-[#F7C5D1]"
    />
  );
}

export function ScrollProgressBar() {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) return null;

  return <ScrollProgressBarActive />;
}

/**
 * Fondo "Luz y Amor": lienzo marfil luminoso (#FFF8F3), rayos dorados desde la esquina
 * superior izquierda (#D4AF37 / #F2E2C6), ondas sedosas rosa empolvado (#F7C5D1)
 * en la parte inferior derecha y destellos suaves.
 */
export function LuzYAmorBackdrop({
  flipWaves = false,
}: {
  flipWaves?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Base luminosa marfil a beige cálido */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 75% at 15% 10%, rgba(242,226,198,0.55) 0%, rgba(255,248,243,0.92) 55%, rgba(247,197,209,0.22) 100%)",
        }}
      />

      {/* Rayos de luz dorados diagonales desde arriba a la izquierda */}
      <div
        className="absolute -top-12 -left-12 w-[90%] h-[85%] opacity-75"
        style={{
          background:
            "conic-gradient(from 108deg at 0% 0%, transparent 0deg, rgba(242,226,198,0.65) 8deg, rgba(212,175,55,0.16) 15deg, transparent 24deg, rgba(255,248,243,0.75) 32deg, rgba(212,175,55,0.18) 42deg, transparent 52deg, rgba(242,226,198,0.5) 62deg, transparent 78deg)",
          filter: "blur(6px)",
        }}
      />

      {/* Ondas sedosas rosa empolvado (#F7C5D1) y luz dorada en el borde inferior */}
      <svg
        viewBox="0 0 1440 520"
        fill="none"
        preserveAspectRatio="none"
        className={`absolute bottom-0 left-0 w-full h-56 sm:h-72 md:h-80 opacity-85 ${
          flipWaves ? "-scale-x-100" : ""
        }`}
      >
        <defs>
          <linearGradient id="silkRose1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF8F3" stopOpacity="0.1" />
            <stop offset="48%" stopColor="#F7C5D1" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F7C5D1" stopOpacity="0.82" />
          </linearGradient>
          <linearGradient id="silkRose2" x1="0.1" y1="0" x2="1" y2="0.9">
            <stop offset="0%" stopColor="#F2E2C6" stopOpacity="0.18" />
            <stop offset="55%" stopColor="#F7C5D1" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#FFF8F3" stopOpacity="0.45" />
          </linearGradient>
          <linearGradient id="silkGoldEdge" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0" />
            <stop offset="55%" stopColor="#D4AF37" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#FFF8F3" stopOpacity="0.65" />
          </linearGradient>
        </defs>

        <path
          d="M0 440C280 410 520 450 820 355C1080 272 1260 155 1440 85V520H0V440Z"
          fill="url(#silkRose1)"
        />
        <path
          d="M0 475C340 435 640 465 950 365C1185 290 1320 205 1440 145V520H0V475Z"
          fill="url(#silkRose2)"
        />
        <path
          d="M210 470C540 430 820 420 1090 318C1245 258 1355 190 1440 135"
          stroke="url(#silkGoldEdge)"
          strokeWidth="1.5"
        />
        <path
          d="M420 500C720 465 980 430 1230 330C1320 295 1385 258 1440 220"
          stroke="#FFF8F3"
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
      </svg>

      <AmbientParticles variant="light" />
    </div>
  );
}

const PARTICLE_MOTES = [
  { top: "8%", left: "11%", size: "w-1.5 h-1.5", delay: "0s", duration: "7.5s", tone: "gold" },
  { top: "14%", left: "26%", size: "w-1 h-1", delay: "1.2s", duration: "9s", tone: "ivory" },
  { top: "18%", left: "72%", size: "w-2 h-2", delay: "0.6s", duration: "8.5s", tone: "gold" },
  { top: "11%", left: "86%", size: "w-1.5 h-1.5", delay: "2.1s", duration: "7s", tone: "rose" },
  { top: "24%", left: "16%", size: "w-2 h-2", delay: "1.8s", duration: "10s", tone: "ivory" },
  { top: "29%", left: "42%", size: "w-1 h-1", delay: "0.4s", duration: "8s", tone: "gold" },
  { top: "26%", left: "91%", size: "w-1.5 h-1.5", delay: "2.8s", duration: "9.5s", tone: "gold" },
  { top: "36%", left: "8%", size: "w-1.5 h-1.5", delay: "1.5s", duration: "7.8s", tone: "rose" },
  { top: "42%", left: "81%", size: "w-2 h-2", delay: "0.9s", duration: "11s", tone: "ivory" },
  { top: "48%", left: "22%", size: "w-1 h-1", delay: "3.2s", duration: "8.2s", tone: "gold" },
  { top: "53%", left: "64%", size: "w-1.5 h-1.5", delay: "1.1s", duration: "9.2s", tone: "gold" },
  { top: "59%", left: "94%", size: "w-1 h-1", delay: "2.4s", duration: "7.4s", tone: "ivory" },
  { top: "64%", left: "13%", size: "w-2 h-2", delay: "0.7s", duration: "10.5s", tone: "gold" },
  { top: "68%", left: "48%", size: "w-1 h-1", delay: "2.9s", duration: "8.8s", tone: "rose" },
  { top: "74%", left: "76%", size: "w-2.5 h-2.5", delay: "1.6s", duration: "9.8s", tone: "ivory" },
  { top: "79%", left: "31%", size: "w-1.5 h-1.5", delay: "0.3s", duration: "7.6s", tone: "gold" },
  { top: "84%", left: "88%", size: "w-2 h-2", delay: "2.2s", duration: "8.4s", tone: "gold" },
  { top: "89%", left: "19%", size: "w-1.5 h-1.5", delay: "1.4s", duration: "9.1s", tone: "ivory" },
  { top: "92%", left: "58%", size: "w-1 h-1", delay: "3.5s", duration: "7.9s", tone: "gold" },
  { top: "34%", left: "61%", size: "w-1 h-1", delay: "2.0s", duration: "8.6s", tone: "ivory" },
] as const;

const STAR_GLINTS = [
  { top: "13%", left: "21%", size: "w-3.5 h-3.5", delay: "0.5s" },
  { top: "22%", left: "82%", size: "w-4 h-4", delay: "1.9s" },
  { top: "46%", left: "10%", size: "w-3 h-3", delay: "2.7s" },
  { top: "62%", left: "87%", size: "w-4 h-4", delay: "1.1s" },
  { top: "78%", left: "24%", size: "w-3.5 h-3.5", delay: "3.1s" },
  { top: "86%", left: "74%", size: "w-3 h-3", delay: "0.8s" },
] as const;

export function AmbientParticles({
  variant = "light",
}: {
  variant?: "light" | "dark";
}) {
  const getToneClass = (tone: "gold" | "ivory" | "rose") => {
    if (variant === "dark") {
      if (tone === "gold") {
        return "bg-[#D4AF37]/80 shadow-[0_0_10px_rgba(212,175,55,0.7)]";
      }
      if (tone === "rose") {
        return "bg-[#F7C5D1]/70 shadow-[0_0_10px_rgba(247,197,209,0.55)]";
      }
      return "bg-[#FFF8F3]/75 shadow-[0_0_10px_rgba(255,248,243,0.65)]";
    }

    if (tone === "gold") {
      return "bg-[#D4AF37]/65 shadow-[0_0_10px_rgba(212,175,55,0.55)]";
    }
    if (tone === "rose") {
      return "bg-[#F7C5D1]/85 shadow-[0_0_10px_rgba(247,197,209,0.7)]";
    }
    return "bg-[#FFF8F3] shadow-[0_0_12px_rgba(212,175,55,0.6)]";
  };

  const starColor =
    variant === "dark" ? "text-[#F2E2C6]/75" : "text-[#D4AF37]/60";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {PARTICLE_MOTES.map((p, idx) => (
        <span
          key={`mote-${idx}`}
          style={{
            top: p.top,
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
          className={`absolute rounded-full animate-particle-drift ${p.size} ${getToneClass(
            p.tone
          )}`}
        />
      ))}

      {STAR_GLINTS.map((s, idx) => (
        <svg
          key={`glint-${idx}`}
          viewBox="0 0 24 24"
          fill="currentColor"
          style={{
            top: s.top,
            left: s.left,
            animationDelay: s.delay,
          }}
          className={`absolute animate-particle-twinkle ${s.size} ${starColor}`}
        >
          <path d="M12 1.5C12.4 7.6 16.4 11.6 22.5 12C16.4 12.4 12.4 16.4 12 22.5C11.6 16.4 7.6 12.4 1.5 12C7.6 11.6 11.6 7.6 12 1.5Z" />
        </svg>
      ))}
    </div>
  );
}


