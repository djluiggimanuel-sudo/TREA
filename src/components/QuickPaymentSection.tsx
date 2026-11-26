import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CreditCard, Download, ExternalLink, QrCode } from "lucide-react";
import {
  LAUNCH_DEADLINE_ISO,
  PAYMENT_URL,
  WHATSAPP_NUMBER,
} from "../config/constants";
import {
  AmbientParticles,
  ButterflySvg,
  GoldDivider,
  Reveal,
  ScrollParallax,
} from "./Motifs";

const QR_IMAGE_PATH =
  "/assets/aistudio/WhatsApp_Image_2026-11-25_at_7.37.42_PM_6c96173c.jpeg";

export function QuickPaymentSection() {
  const prefersReduced = useReducedMotion();
  const [qrError, setQrError] = useState(false);

  const isLaunchActive = Date.now() < new Date(LAUNCH_DEADLINE_ISO).getTime();

  const receiptMessage = encodeURIComponent(
    "Hola, adjunto el comprobante de pago de mi inscripción a la inmersión de 3 días: Lo que no te vas a llevar al 2027 🦋"
  );
  const receiptWhatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${receiptMessage}`;

  return (
    <motion.section
      id="pago-rapido"
      aria-labelledby="pago-rapido-heading"
      initial={prefersReduced ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden py-24 sm:py-28 bg-[#5B0D22] text-[#FFF8F3] scroll-mt-24"
    >
      {/* Subtle radial glow ("Transformación") */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 18% 30%, rgba(212,175,55,0.12) 0%, transparent 48%), radial-gradient(circle at 82% 72%, rgba(247,197,209,0.12) 0%, transparent 50%)",
        }}
      />

      <AmbientParticles variant="dark" />

      {/* Decorative floating butterfly */}
      <ScrollParallax
        offset={65}
        rotate={-12}
        className="pointer-events-none absolute top-14 right-[8%]"
      >
        <div aria-hidden="true" className="text-[#D4AF37]/25 animate-butterfly">
          <ButterflySvg className="w-20 h-16 sm:w-28 sm:h-24" animated />
        </div>
      </ScrollParallax>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs sm:text-sm tracking-[0.22em] uppercase text-[#F2E2C6]/85 mb-3">
            Aporte directo
          </p>
          <h2
            id="pago-rapido-heading"
            className="font-display text-3xl sm:text-4xl uppercase tracking-[0.08em] text-[#D4AF37]"
          >
            Pago rápido
          </h2>
          <GoldDivider dark />
        </Reveal>

        <Reveal delay={0.12} variant="bloom">
          <div className="glass-dark p-7 sm:p-10 md:p-12 grid grid-cols-1 md:grid-cols-12 items-center gap-8 md:gap-12">
            {/* QR Code Card */}
            <div className="md:col-span-5 flex flex-col items-center">
              <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-3xl bg-[#FFF8F3] p-3.5 border border-[#D4AF37]/70 shadow-[0_20px_45px_-14px_rgba(13,27,42,0.55)] flex items-center justify-center">
                {!qrError ? (
                  <img
                    src={QR_IMAGE_PATH}
                    alt="Código QR para pago rápido de la inmersión de 3 días TREA"
                    referrerPolicy="no-referrer"
                    onError={() => setQrError(true)}
                    className="w-full h-full object-contain rounded-xl"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center gap-2 text-center p-4 text-[#5B0D22]">
                    <QrCode className="w-12 h-12 text-[#D4AF37]" />
                    <span className="text-xs font-medium">
                      Código QR de pago TREA
                    </span>
                  </div>
                )}
              </div>

              <a
                href={QR_IMAGE_PATH}
                download="QR-Pago-TREA-2027.jpeg"
                className="mt-4 inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-[#F2E2C6]/90 hover:text-[#D4AF37] transition-colors py-2 px-3 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Guardar código QR</span>
              </a>
            </div>

            {/* Instructions & Payment / Confirmation CTAs */}
            <div className="md:col-span-7 text-center md:text-left space-y-5">
              <div>
                <h3 className="font-display text-xl sm:text-2xl uppercase tracking-[0.06em] text-[#FFF8F3]">
                  Escanea o paga en línea
                </h3>
                <p className="mt-2 font-quote italic text-lg sm:text-xl text-[#F2E2C6]">
                  {isLaunchActive
                    ? "Precio de lanzamiento: $20 USD (≈ $70.000 COP desde Colombia)"
                    : "Valor vigente: $30 USD ($100.000 COP)"}
                </p>
              </div>

              <ol className="space-y-3 text-sm sm:text-base text-[#F2E2C6]/90 leading-relaxed text-left">
                <li className="flex items-start gap-3">
                  <span className="font-display text-xs text-[#D4AF37] pt-1 shrink-0">
                    01.
                  </span>
                  <span>
                    Escanea el código QR desde tu aplicación bancaria o ingresa directamente con el botón de pago en línea.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-display text-xs text-[#D4AF37] pt-1 shrink-0">
                    02.
                  </span>
                  <span>
                    Realiza el pago correspondiente a tu fecha de inscripción.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-display text-xs text-[#D4AF37] pt-1 shrink-0">
                    03.
                  </span>
                  <span>
                    Envíanos tu comprobante por WhatsApp para validar tu cupo y compartirte el acceso a Google Meet.
                  </span>
                </li>
              </ol>

              <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-center md:items-start gap-3.5">
                <a
                  href={PAYMENT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto btn-gold inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF8F3]"
                >
                  <CreditCard className="w-4 h-4" aria-hidden="true" />
                  <span>Ir a pagar en línea</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>

                <a
                  href={receiptWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase border border-[#D4AF37]/65 bg-[#FFF8F3]/10 text-[#FFF8F3] hover:bg-[#FFF8F3]/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                >
                  <span>Enviar comprobante por WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </motion.section>
  );
}
