import React, { useState } from "react";
import { ButterflySvg } from "./Motifs";

const DEFAULT_LOGO_IMAGE =
  "/assets/aistudio/LOGO_TREA.jpg_60e8e852.jpeg";

interface LogoProps {
  /**
   * Ruta del emblema/logo de TREA.
   */
  imageSrc?: string;
  imageAlt?: string;
  variant?: "light" | "dark";
  size?: "sm" | "lg";
  showSubtitle?: boolean;
  className?: string;
}

export function Logo({
  imageSrc = DEFAULT_LOGO_IMAGE,
  imageAlt = "TREA — Escuela de Terapia de Reintegración Espiritual en Amor",
  variant = "light",
  size = "sm",
  showSubtitle = true,
  className = "",
}: LogoProps) {
  const [imgError, setImgError] = useState(false);

  const titleColor = variant === "dark" ? "text-[#FFF8F3]" : "text-[#5B0D22]";
  const subtitleColor =
    variant === "dark" ? "text-[#F2E2C6]/85" : "text-[#5B0D22]/80";
  const butterflyColor = "text-[#D4AF37]";

  if (size === "lg") {
    return (
      <div
        className={`inline-flex flex-col items-center text-center gap-4 ${className}`}
      >
        {imageSrc && !imgError ? (
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full p-1.5 border border-[#D4AF37]/65 bg-gradient-to-br from-[#D4AF37]/25 via-[#FFF8F3]/10 to-[#D4AF37]/20 shadow-[0_0_45px_-10px_rgba(212,175,55,0.45)] shrink-0">
            <div className="w-full h-full rounded-full overflow-hidden border border-[#D4AF37]/70 bg-[#FFF8F3]">
              <img
                src={imageSrc}
                alt={imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover scale-[1.03]"
              />
            </div>
          </div>
        ) : (
          <ButterflySvg className={`w-14 h-12 ${butterflyColor} shrink-0`} />
        )}

        <div className="inline-flex flex-col items-center text-center leading-none">
          <span
            className={`font-display text-3xl sm:text-4xl font-medium leading-none tracking-[0.28em] pl-[0.28em] uppercase whitespace-nowrap ${titleColor}`}
          >
            TREA
          </span>
          {showSubtitle && (
            <span
              className={`mt-2 w-min min-w-full text-[11px] sm:text-xs leading-[1.3] tracking-[0.02em] font-normal ${subtitleColor}`}
            >
              Escuela de Terapia de Reintegración Espiritual en Amor
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      {imageSrc && !imgError ? (
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border border-[#D4AF37]/65 bg-[#FFF8F3] shadow-[0_6px_18px_-6px_rgba(91,13,34,0.28)] shrink-0">
          <img
            src={imageSrc}
            alt={imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover scale-[1.03]"
          />
        </div>
      ) : (
        <ButterflySvg className={`w-7 h-6 ${butterflyColor} shrink-0`} />
      )}

      <div className="inline-flex flex-col items-center text-center leading-none">
        <span
          className={`font-display text-[23px] sm:text-[26px] font-medium leading-none tracking-[0.25em] pl-[0.25em] uppercase whitespace-nowrap ${titleColor}`}
        >
          TREA
        </span>
        {showSubtitle && (
          <span
            className={`mt-1 w-min min-w-full text-[8.5px] sm:text-[9px] leading-[1.18] tracking-[0.01em] font-normal ${subtitleColor}`}
          >
            Escuela de Terapia de Reintegración Espiritual en Amor
          </span>
        )}
      </div>
    </div>
  );
}
