import React, { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, ExternalLink, Loader2, X } from "lucide-react";
import { PAYMENT_URL, WHATSAPP_NUMBER } from "../config/constants";
import {
  AmbientParticles,
  ButterflySvg,
  FloralCornerSvg,
  GoldDivider,
  Reveal,
  ScrollParallax,
} from "./Motifs";

const HOW_FOUND_OPTIONS = [
  "Instagram",
  "Facebook",
  "TikTok",
  "YouTube",
  "WhatsApp (comunidad de Mercedes)",
  "El taller del jueves 26 de noviembre",
  "Me lo recomendó un terapeuta de TREA",
  "Me lo recomendó un amigo o familiar",
  "Otro",
] as const;

interface FormValues {
  nombre: string;
  correo: string;
  whatsapp: string;
  paisCiudad: string;
  comoLlegue: string;
  recomendadoPor: string;
  expectativa: string;
  autorizoDatos: boolean;
  entiendoEducativo: boolean;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  nombre: "",
  correo: "",
  whatsapp: "",
  paisCiudad: "",
  comoLlegue: "",
  recomendadoPor: "",
  expectativa: "",
  autorizoDatos: false,
  entiendoEducativo: false,
};

export function RegistrationSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<{
    nombre: string;
    whatsappUrl: string;
    popupBlocked: boolean;
  } | null>(null);
  const [policyModalOpen, setPolicyModalOpen] = useState(false);
  const [focusedField, setFocusedField] = useState<keyof FormValues | null>(
    null
  );

  const submittingLock = useRef(false);
  const prefersReduced = useReducedMotion();

  const fieldRefs = {
    nombre: useRef<HTMLInputElement>(null),
    correo: useRef<HTMLInputElement>(null),
    whatsapp: useRef<HTMLInputElement>(null),
    paisCiudad: useRef<HTMLInputElement>(null),
    comoLlegue: useRef<HTMLSelectElement>(null),
    recomendadoPor: useRef<HTMLInputElement>(null),
    expectativa: useRef<HTMLTextAreaElement>(null),
    autorizoDatos: useRef<HTMLInputElement>(null),
    entiendoEducativo: useRef<HTMLInputElement>(null),
  };

  const updateField = <K extends keyof FormValues>(
    field: K,
    value: FormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validate = (data: FormValues): FormErrors => {
    const newErrors: FormErrors = {};

    if (!data.nombre.trim()) {
      newErrors.nombre = "Por favor escribe tu nombre completo.";
    }

    const emailTrimmed = data.correo.trim();
    if (!emailTrimmed) {
      newErrors.correo = "Por favor escribe tu correo electrónico.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailTrimmed)) {
      newErrors.correo = "Ingresa un correo electrónico válido.";
    }

    const digitsOnly = data.whatsapp.replace(/\D/g, "");
    if (!data.whatsapp.trim()) {
      newErrors.whatsapp = "Por favor ingresa tu número de WhatsApp.";
    } else if (digitsOnly.length < 8) {
      newErrors.whatsapp =
        "El número debe incluir al menos 8 dígitos con tu código de país.";
    }

    if (!data.paisCiudad.trim()) {
      newErrors.paisCiudad = "Por favor indica tu país y ciudad.";
    }

    if (!data.comoLlegue) {
      newErrors.comoLlegue = "Selecciona una opción de la lista.";
    }

    if (!data.recomendadoPor.trim()) {
      newErrors.recomendadoPor =
        'Escribe el nombre de quien te invitó o "Nadie".';
    }

    if (!data.autorizoDatos) {
      newErrors.autorizoDatos =
        "Debes autorizar el tratamiento de tus datos personales para continuar.";
    }

    if (!data.entiendoEducativo) {
      newErrors.entiendoEducativo =
        "Por favor confirma que comprendes que este espacio es educativo y no reemplaza una terapia.";
    }

    return newErrors;
  };

  const buildWhatsAppUrl = (data: FormValues) => {
    const expectativaText = data.expectativa.trim()
      ? data.expectativa.trim()
      : "—";

    const message = [
      "Hola, quiero inscribirme a la inmersión de 3 días: Lo que no te vas a llevar al 2027 🦋",
      "",
      `*Nombre:* ${data.nombre.trim()}`,
      `*Correo:* ${data.correo.trim()}`,
      `*WhatsApp:* ${data.whatsapp.trim()}`,
      `*País y ciudad:* ${data.paisCiudad.trim()}`,
      `*Cómo llegué:* ${data.comoLlegue}`,
      `*Me recomendó:* ${data.recomendadoPor.trim()}`,
      `*Quiero llevarme:* ${expectativaText}`,
      "*Autorizo tratamiento de datos:* Sí",
      "*Entiendo que no reemplaza una terapia:* Sí",
    ].join("\n");

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submittingLock.current || isSubmitting) return;

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const order: (keyof FormValues)[] = [
        "nombre",
        "correo",
        "whatsapp",
        "paisCiudad",
        "comoLlegue",
        "recomendadoPor",
        "autorizoDatos",
        "entiendoEducativo",
      ];
      const firstInvalid = order.find((k) => validationErrors[k]);
      if (firstInvalid) {
        const el = fieldRefs[firstInvalid].current;
        if (el) {
          el.focus({ preventScroll: false });
          el.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
      return;
    }

    submittingLock.current = true;
    setIsSubmitting(true);

    const whatsappUrl = buildWhatsAppUrl(values);

    window.setTimeout(() => {
      const opened = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      const popupBlocked = !opened || opened.closed;

      setSubmittedData({
        nombre: values.nombre.trim(),
        whatsappUrl,
        popupBlocked,
      });
      setIsSubmitting(false);
      submittingLock.current = false;
    }, 380);
  };

  const isFloated = (field: keyof FormValues, value: string) =>
    focusedField === field || value.length > 0;

  return (
    <motion.section
      id="inscripcion"
      aria-labelledby="inscripcion-heading"
      initial={prefersReduced ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden py-24 sm:py-32 scroll-mt-24 bg-[#FFF8F3]"
      style={{
        background:
          "radial-gradient(ellipse 85% 75% at 15% 15%, rgba(242,226,198,0.42) 0%, #FFF8F3 55%, rgba(247,197,209,0.3) 100%)",
      }}
    >
      <AmbientParticles variant="light" />

      {/* Floral corners ("Jardín del Alma") */}
      <ScrollParallax
        offset={48}
        className="pointer-events-none absolute top-0 left-0 opacity-75"
      >
        <div aria-hidden="true">
          <FloralCornerSvg className="w-40 h-40 sm:w-56 sm:h-56" />
        </div>
      </ScrollParallax>
      <ScrollParallax
        offset={-48}
        className="pointer-events-none absolute bottom-0 right-0 opacity-75"
      >
        <div aria-hidden="true" className="rotate-180">
          <FloralCornerSvg className="w-40 h-40 sm:w-56 sm:h-56" />
        </div>
      </ScrollParallax>

      {/* Soft ambient orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 right-8 w-80 h-80 rounded-full bg-[#D4AF37]/15 blur-[100px] animate-float-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 left-8 w-96 h-96 rounded-full bg-[#F7C5D1]/50 blur-[110px] animate-float-slow-reverse"
      />

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-12">
          <p className="text-xs sm:text-sm tracking-[0.22em] uppercase text-[#5B0D22]/75 mb-3">
            Reserva tu espacio en vivo
          </p>
          <h2
            id="inscripcion-heading"
            className="font-display text-3xl sm:text-4xl uppercase tracking-[0.08em] text-[#5B0D22]"
          >
            Inscripción
          </h2>
          <GoldDivider />
        </Reveal>

        <Reveal delay={0.1} variant="bloom">
          <div className="glass-light-gold p-7 sm:p-11 md:p-12">
            {submittedData ? (
              <motion.div
                initial={
                  prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="text-center py-6 sm:py-8 space-y-6"
              >
                <div className="mx-auto w-20 h-20 rounded-full bg-[#FFF8F3]/80 border border-[#D4AF37]/60 flex items-center justify-center shadow-[0_14px_32px_-12px_rgba(212,175,55,0.45)] animate-butterfly">
                  <ButterflySvg className="w-10 h-9 text-[#D4AF37]" animated />
                </div>

                <div className="space-y-3 max-w-lg mx-auto">
                  <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-[0.06em] text-[#5B0D22]">
                    Tu lugar está en camino
                  </h3>
                  <p className="font-quote italic text-xl text-[#5B0D22]/90 leading-relaxed">
                    Gracias, {submittedData.nombre}. Se abrió WhatsApp con tu inscripción; solo falta que envíes el mensaje.
                  </p>
                  {submittedData.popupBlocked && (
                    <p className="text-sm text-[#5B0D22] bg-[#F7C5D1]/35 border border-[#5B0D22]/20 rounded-xl px-4 py-2.5">
                      Tu navegador bloqueó la ventana automática. Toca el botón de abajo para abrir WhatsApp y enviar tu inscripción.
                    </p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                  <a
                    href={submittedData.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto btn-gold inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold tracking-wider uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B0D22]"
                  >
                    <span>Abrir WhatsApp</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>

                  {PAYMENT_URL === "#" ? (
                    <a
                      href="#pago-rapido"
                      onClick={(e) => {
                        e.preventDefault();
                        document
                          .querySelector("#pago-rapido")
                          ?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold tracking-wider uppercase border border-[#5B0D22]/45 bg-[#FFF8F3]/75 text-[#5B0D22] hover:bg-[#FFF8F3] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                    >
                      <span>Ir al pago</span>
                    </a>
                  ) : (
                    <a
                      href={PAYMENT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold tracking-wider uppercase border border-[#5B0D22]/45 bg-[#FFF8F3]/75 text-[#5B0D22] hover:bg-[#FFF8F3] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                    >
                      <span>Ir al pago</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* 1. Nombre completo */}
                <div>
                  <div className="relative">
                    <input
                      ref={fieldRefs.nombre}
                      id="field-nombre"
                      name="nombre"
                      type="text"
                      required
                      autoComplete="name"
                      value={values.nombre}
                      onFocus={() => setFocusedField("nombre")}
                      onBlur={() => setFocusedField(null)}
                      onChange={(e) => updateField("nombre", e.target.value)}
                      aria-invalid={Boolean(errors.nombre)}
                      aria-describedby={
                        errors.nombre ? "error-nombre" : undefined
                      }
                      className={`w-full rounded-2xl bg-[#FFF8F3]/75 px-4 pt-6 pb-2.5 text-base text-[#5B0D22] border transition-colors focus:outline-none focus:bg-[#FFF8F3] ${
                        errors.nombre
                          ? "border-[#5B0D22] ring-1 ring-[#5B0D22]/30"
                          : "border-[#D4AF37]/40 focus:border-[#D4AF37]"
                      }`}
                    />
                    <label
                      htmlFor="field-nombre"
                      className={`pointer-events-none absolute left-4 transition-all duration-200 ${
                        isFloated("nombre", values.nombre)
                          ? "top-2 text-[11px] uppercase tracking-wider text-[#5B0D22] font-semibold"
                          : "top-4 text-base text-[#5B0D22]/70"
                      }`}
                    >
                      Nombre completo *
                    </label>
                  </div>
                  {errors.nombre && (
                    <p
                      id="error-nombre"
                      role="alert"
                      className="mt-1.5 text-xs sm:text-sm text-[#5B0D22] font-medium"
                    >
                      {errors.nombre}
                    </p>
                  )}
                </div>

                {/* 2. Correo electrónico & 3. WhatsApp */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <div className="relative">
                      <input
                        ref={fieldRefs.correo}
                        id="field-correo"
                        name="correo"
                        type="email"
                        required
                        autoComplete="email"
                        value={values.correo}
                        onFocus={() => setFocusedField("correo")}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => updateField("correo", e.target.value)}
                        aria-invalid={Boolean(errors.correo)}
                        aria-describedby={
                          errors.correo
                            ? "hint-correo error-correo"
                            : "hint-correo"
                        }
                        className={`w-full rounded-2xl bg-[#FFF8F3]/75 px-4 pt-6 pb-2.5 text-base text-[#5B0D22] border transition-colors focus:outline-none focus:bg-[#FFF8F3] ${
                          errors.correo
                            ? "border-[#5B0D22] ring-1 ring-[#5B0D22]/30"
                            : "border-[#D4AF37]/40 focus:border-[#D4AF37]"
                        }`}
                      />
                      <label
                        htmlFor="field-correo"
                        className={`pointer-events-none absolute left-4 transition-all duration-200 ${
                          isFloated("correo", values.correo)
                            ? "top-2 text-[11px] uppercase tracking-wider text-[#5B0D22] font-semibold"
                            : "top-4 text-base text-[#5B0D22]/70"
                        }`}
                      >
                        Correo electrónico *
                      </label>
                    </div>
                    <p
                      id="hint-correo"
                      className="mt-1.5 text-xs text-[#5B0D22]/70"
                    >
                      Para confirmación y enlaces.
                    </p>
                    {errors.correo && (
                      <p
                        id="error-correo"
                        role="alert"
                        className="mt-1 text-xs sm:text-sm text-[#5B0D22] font-medium"
                      >
                        {errors.correo}
                      </p>
                    )}
                  </div>

                  <div>
                    <div className="relative">
                      <input
                        ref={fieldRefs.whatsapp}
                        id="field-whatsapp"
                        name="whatsapp"
                        type="tel"
                        required
                        autoComplete="tel"
                        placeholder={
                          focusedField === "whatsapp" ? "+57 300 000 0000" : ""
                        }
                        value={values.whatsapp}
                        onFocus={() => setFocusedField("whatsapp")}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) =>
                          updateField("whatsapp", e.target.value)
                        }
                        aria-invalid={Boolean(errors.whatsapp)}
                        aria-describedby={
                          errors.whatsapp
                            ? "hint-whatsapp error-whatsapp"
                            : "hint-whatsapp"
                        }
                        className={`w-full rounded-2xl bg-[#FFF8F3]/75 px-4 pt-6 pb-2.5 text-base text-[#5B0D22] placeholder:text-[#5B0D22]/35 border transition-colors focus:outline-none focus:bg-[#FFF8F3] ${
                          errors.whatsapp
                            ? "border-[#5B0D22] ring-1 ring-[#5B0D22]/30"
                            : "border-[#D4AF37]/40 focus:border-[#D4AF37]"
                        }`}
                      />
                      <label
                        htmlFor="field-whatsapp"
                        className={`pointer-events-none absolute left-4 transition-all duration-200 ${
                          isFloated("whatsapp", values.whatsapp)
                            ? "top-2 text-[11px] uppercase tracking-wider text-[#5B0D22] font-semibold"
                            : "top-4 text-base text-[#5B0D22]/70"
                        }`}
                      >
                        WhatsApp con código de país *
                      </label>
                    </div>
                    <p
                      id="hint-whatsapp"
                      className="mt-1.5 text-xs text-[#5B0D22]/70"
                    >
                      Para recordatorios y acceso. Ej: +57 300 000 0000
                    </p>
                    {errors.whatsapp && (
                      <p
                        id="error-whatsapp"
                        role="alert"
                        className="mt-1 text-xs sm:text-sm text-[#5B0D22] font-medium"
                      >
                        {errors.whatsapp}
                      </p>
                    )}
                  </div>
                </div>

                {/* 4. País y ciudad */}
                <div>
                  <div className="relative">
                    <input
                      ref={fieldRefs.paisCiudad}
                      id="field-pais-ciudad"
                      name="paisCiudad"
                      type="text"
                      required
                      value={values.paisCiudad}
                      onFocus={() => setFocusedField("paisCiudad")}
                      onBlur={() => setFocusedField(null)}
                      onChange={(e) =>
                        updateField("paisCiudad", e.target.value)
                      }
                      aria-invalid={Boolean(errors.paisCiudad)}
                      aria-describedby={
                        errors.paisCiudad ? "error-pais-ciudad" : undefined
                      }
                      className={`w-full rounded-2xl bg-[#FFF8F3]/75 px-4 pt-6 pb-2.5 text-base text-[#5B0D22] border transition-colors focus:outline-none focus:bg-[#FFF8F3] ${
                        errors.paisCiudad
                          ? "border-[#5B0D22] ring-1 ring-[#5B0D22]/30"
                          : "border-[#D4AF37]/40 focus:border-[#D4AF37]"
                      }`}
                    />
                    <label
                      htmlFor="field-pais-ciudad"
                      className={`pointer-events-none absolute left-4 transition-all duration-200 ${
                        isFloated("paisCiudad", values.paisCiudad)
                          ? "top-2 text-[11px] uppercase tracking-wider text-[#5B0D22] font-semibold"
                          : "top-4 text-base text-[#5B0D22]/70"
                      }`}
                    >
                      País y ciudad *
                    </label>
                  </div>
                  {errors.paisCiudad && (
                    <p
                      id="error-pais-ciudad"
                      role="alert"
                      className="mt-1.5 text-xs sm:text-sm text-[#5B0D22] font-medium"
                    >
                      {errors.paisCiudad}
                    </p>
                  )}
                </div>

                {/* 5. ¿Cómo llegaste a este espacio? */}
                <div>
                  <div className="relative">
                    <select
                      ref={fieldRefs.comoLlegue}
                      id="field-como-llegue"
                      name="comoLlegue"
                      required
                      value={values.comoLlegue}
                      onFocus={() => setFocusedField("comoLlegue")}
                      onBlur={() => setFocusedField(null)}
                      onChange={(e) =>
                        updateField("comoLlegue", e.target.value)
                      }
                      aria-invalid={Boolean(errors.comoLlegue)}
                      aria-describedby={
                        errors.comoLlegue ? "error-como-llegue" : undefined
                      }
                      className={`w-full appearance-none rounded-2xl bg-[#FFF8F3]/75 px-4 pt-6 pb-2.5 pr-10 text-base text-[#5B0D22] border transition-colors focus:outline-none focus:bg-[#FFF8F3] ${
                        errors.comoLlegue
                          ? "border-[#5B0D22] ring-1 ring-[#5B0D22]/30"
                          : "border-[#D4AF37]/40 focus:border-[#D4AF37]"
                      }`}
                    >
                      <option value="" disabled>
                        Selecciona una opción
                      </option>
                      {HOW_FOUND_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <label
                      htmlFor="field-como-llegue"
                      className="pointer-events-none absolute left-4 top-2 text-[11px] uppercase tracking-wider text-[#5B0D22] font-semibold"
                    >
                      ¿Cómo llegaste a este espacio? *
                    </label>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#5B0D22]/70 text-xs"
                    >
                      ▾
                    </span>
                  </div>
                  {errors.comoLlegue && (
                    <p
                      id="error-como-llegue"
                      role="alert"
                      className="mt-1.5 text-xs sm:text-sm text-[#5B0D22] font-medium"
                    >
                      {errors.comoLlegue}
                    </p>
                  )}
                </div>

                {/* 6. ¿Alguien te recomendó o invitó? */}
                <div>
                  <div className="relative">
                    <input
                      ref={fieldRefs.recomendadoPor}
                      id="field-recomendado-por"
                      name="recomendadoPor"
                      type="text"
                      required
                      value={values.recomendadoPor}
                      onFocus={() => setFocusedField("recomendadoPor")}
                      onBlur={() => setFocusedField(null)}
                      onChange={(e) =>
                        updateField("recomendadoPor", e.target.value)
                      }
                      aria-invalid={Boolean(errors.recomendadoPor)}
                      aria-describedby={
                        errors.recomendadoPor
                          ? "hint-recomendado error-recomendado"
                          : "hint-recomendado"
                      }
                      className={`w-full rounded-2xl bg-[#FFF8F3]/75 px-4 pt-8 pb-3 text-base text-[#5B0D22] border transition-colors focus:outline-none focus:bg-[#FFF8F3] ${
                        errors.recomendadoPor
                          ? "border-[#5B0D22] ring-1 ring-[#5B0D22]/30"
                          : "border-[#D4AF37]/40 focus:border-[#D4AF37]"
                      }`}
                    />
                    <label
                      htmlFor="field-recomendado-por"
                      className={`pointer-events-none absolute left-4 right-4 leading-snug transition-all duration-200 ${
                        isFloated("recomendadoPor", values.recomendadoPor)
                          ? "top-2 text-[11px] uppercase tracking-wider text-[#5B0D22] font-semibold"
                          : "top-3.5 text-xs sm:text-sm text-[#5B0D22]/70"
                      }`}
                    >
                      ¿Alguien te recomendó o invitó? Nombre del terapeuta o persona *
                    </label>
                  </div>
                  <p
                    id="hint-recomendado"
                    className="mt-1.5 text-xs text-[#5B0D22]/70"
                  >
                    Si no aplica, escribe &ldquo;Nadie&rdquo;.
                  </p>
                  {errors.recomendadoPor && (
                    <p
                      id="error-recomendado"
                      role="alert"
                      className="mt-1 text-xs sm:text-sm text-[#5B0D22] font-medium"
                    >
                      {errors.recomendadoPor}
                    </p>
                  )}
                </div>

                {/* 7. ¿Qué te gustaría llevarte de estos tres días? (opcional) */}
                <div>
                  <div className="relative">
                    <textarea
                      ref={fieldRefs.expectativa}
                      id="field-expectativa"
                      name="expectativa"
                      rows={3}
                      value={values.expectativa}
                      onFocus={() => setFocusedField("expectativa")}
                      onBlur={() => setFocusedField(null)}
                      onChange={(e) =>
                        updateField("expectativa", e.target.value)
                      }
                      className="w-full rounded-2xl bg-[#FFF8F3]/75 px-4 pt-7 pb-3 text-base text-[#5B0D22] border border-[#D4AF37]/40 transition-colors focus:outline-none focus:border-[#D4AF37] focus:bg-[#FFF8F3] resize-none"
                    />
                    <label
                      htmlFor="field-expectativa"
                      className={`pointer-events-none absolute left-4 right-4 transition-all duration-200 ${
                        isFloated("expectativa", values.expectativa)
                          ? "top-2 text-[11px] uppercase tracking-wider text-[#5B0D22] font-semibold"
                          : "top-4 text-sm sm:text-base text-[#5B0D22]/70"
                      }`}
                    >
                      ¿Qué te gustaría llevarte de estos tres días? (opcional)
                    </label>
                  </div>
                </div>

                {/* 8 & 9. Checkboxes obligatorias */}
                <div className="space-y-4 pt-2">
                  <div>
                    <label className="flex items-start gap-3.5 cursor-pointer group">
                      <span className="relative mt-0.5 flex items-center justify-center shrink-0">
                        <input
                          ref={fieldRefs.autorizoDatos}
                          id="field-autorizo-datos"
                          type="checkbox"
                          checked={values.autorizoDatos}
                          onChange={(e) =>
                            updateField("autorizoDatos", e.target.checked)
                          }
                          aria-invalid={Boolean(errors.autorizoDatos)}
                          aria-describedby={
                            errors.autorizoDatos
                              ? "error-autorizo-datos"
                              : undefined
                          }
                          className="peer sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[#D4AF37] ${
                            values.autorizoDatos
                              ? "bg-[#5B0D22] border-[#5B0D22] text-[#FFF8F3]"
                              : "bg-[#FFF8F3]/85 border-[#D4AF37]/60 group-hover:border-[#5B0D22]"
                          }`}
                        >
                          {values.autorizoDatos && (
                            <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                          )}
                        </span>
                      </span>
                      <span className="text-sm text-[#5B0D22]/90 leading-relaxed">
                        Autorizo el tratamiento de mis datos personales.{" "}
                        <button
                          type="button"
                          onClick={() => setPolicyModalOpen(true)}
                          className="underline decoration-[#D4AF37] underline-offset-4 text-[#5B0D22] hover:text-[#5B0D22]/80 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded"
                        >
                          Ver política de datos
                        </button>
                      </span>
                    </label>
                    {errors.autorizoDatos && (
                      <p
                        id="error-autorizo-datos"
                        role="alert"
                        className="mt-1.5 ml-8 text-xs sm:text-sm text-[#5B0D22] font-medium"
                      >
                        {errors.autorizoDatos}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="flex items-start gap-3.5 cursor-pointer group">
                      <span className="relative mt-0.5 flex items-center justify-center shrink-0">
                        <input
                          ref={fieldRefs.entiendoEducativo}
                          id="field-entiendo-educativo"
                          type="checkbox"
                          checked={values.entiendoEducativo}
                          onChange={(e) =>
                            updateField("entiendoEducativo", e.target.checked)
                          }
                          aria-invalid={Boolean(errors.entiendoEducativo)}
                          aria-describedby={
                            errors.entiendoEducativo
                              ? "error-entiendo-educativo"
                              : undefined
                          }
                          className="peer sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[#D4AF37] ${
                            values.entiendoEducativo
                              ? "bg-[#5B0D22] border-[#5B0D22] text-[#FFF8F3]"
                              : "bg-[#FFF8F3]/85 border-[#D4AF37]/60 group-hover:border-[#5B0D22]"
                          }`}
                        >
                          {values.entiendoEducativo && (
                            <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                          )}
                        </span>
                      </span>
                      <span className="text-sm text-[#5B0D22]/90 leading-relaxed">
                        Entiendo que este es un espacio educativo y no reemplaza una terapia.
                      </span>
                    </label>
                    {errors.entiendoEducativo && (
                      <p
                        id="error-entiendo-educativo"
                        role="alert"
                        className="mt-1.5 ml-8 text-xs sm:text-sm text-[#5B0D22] font-medium"
                      >
                        {errors.entiendoEducativo}
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-gold rounded-full px-8 py-4 text-sm sm:text-base font-semibold tracking-[0.14em] uppercase inline-flex items-center justify-center gap-2.5 disabled:opacity-65 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B0D22] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF8F3]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2
                          className="w-4 h-4 animate-spin"
                          aria-hidden="true"
                        />
                        <span>Abriendo WhatsApp...</span>
                      </>
                    ) : (
                      <span>Enviar inscripción por WhatsApp</span>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>

      {/* Policy modal (placeholder notice pending final legal copy) */}
      {policyModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#5B0D22]/55 backdrop-blur-sm"
          onClick={() => setPolicyModalOpen(false)}
        >
          <div
            className="glass-light-gold bg-[#FFF8F3]/95 max-w-lg w-full p-7 sm:p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPolicyModalOpen(false)}
              aria-label="Cerrar política de datos"
              className="absolute top-4 right-4 w-9 h-9 rounded-full border border-[#D4AF37]/40 flex items-center justify-center text-[#5B0D22] hover:bg-[#F7C5D1]/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <X className="w-4 h-4" />
            </button>
            <h3
              id="policy-modal-title"
              className="font-display text-xl uppercase tracking-[0.06em] text-[#5B0D22] mb-4 pr-8"
            >
              Política de tratamiento de datos
            </h3>
            <p className="text-sm sm:text-base text-[#5B0D22]/85 leading-relaxed">
              Tus datos personales (nombre, correo electrónico, WhatsApp y ciudad) serán utilizados únicamente por TREA — Escuela de Terapia de Reintegración Espiritual en Amor para gestionar tu inscripción, enviarte los enlaces de acceso a Google Meet, recordatorios de los encuentros y la grabación correspondiente.
            </p>
            <p className="mt-3 text-xs text-[#5B0D22]/75">
              Nota: El texto legal definitivo de esta política será validado e incorporado antes de la publicación final.
            </p>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setPolicyModalOpen(false)}
                className="btn-gold rounded-full px-6 py-2.5 text-xs font-semibold tracking-wider uppercase"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </motion.section>
  );
}
