"use client";

import { useState, type FormEvent } from "react";
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Share2,
  Users,
  PlayCircle,
} from "lucide-react";
import { motion } from "framer-motion";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import SectionHeading from "@/components/ui/SectionHeading";

const subjectOptions = [
  { value: "", label: "Selecciona un asunto" },
  { value: "general", label: "Consulta general" },
  { value: "press", label: "Prensa y medios" },
  { value: "collab", label: "Colaboraciones" },
  { value: "guest", label: "Ser invitado" },
  { value: "sponsor", label: "Patrocinios" },
  { value: "other", label: "Otro" },
];

export default function ContactPageContent() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <>
      <section className="relative pt-28 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-deep/35 via-dark to-dark pointer-events-none" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-gold/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="relative z-10 mx-auto max-w-7xl container-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="inline-block text-gold text-sm font-semibold tracking-widest uppercase mb-3">
              Contacto
            </span>
            <h1 className="text-4xl sm:text-5xl font-black font-[family-name:var(--font-heading)] text-white leading-tight">
              Hablemos{" "}
              <span className="gradient-text">juntos</span>
            </h1>
            <p className="mt-5 text-lg text-silver/75 leading-relaxed">
              Escríbenos para consultas, alianzas o simplemente para saludar.
              Nuestro equipo en Punta Cana responderá lo antes posible.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl container-padding">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            <AnimateOnScroll className="lg:col-span-3" direction="left">
              <div className="rounded-2xl border border-dark-border bg-dark-card p-6 sm:p-10">
                <SectionHeading
                  accent="Mensaje"
                  title="Envíanos un correo"
                  subtitle="Completa el formulario y te contactaremos pronto."
                  centered={false}
                />
                <form onSubmit={handleSubmit} className="space-y-6 -mt-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-silver mb-2"
                    >
                      Nombre completo
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      className="w-full rounded-xl border border-dark-border bg-dark-surface px-4 py-3 text-white placeholder:text-silver/40 focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold/30"
                      placeholder="Tu nombre"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-silver mb-2"
                    >
                      Correo electrónico
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      className="w-full rounded-xl border border-dark-border bg-dark-surface px-4 py-3 text-white placeholder:text-silver/40 focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold/30"
                      placeholder="tu@correo.com"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-medium text-silver mb-2"
                    >
                      Asunto
                    </label>
                    <select
                      id="contact-subject"
                      name="subject"
                      required
                      defaultValue=""
                      className="w-full rounded-xl border border-dark-border bg-dark-surface px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold/30"
                    >
                      {subjectOptions.map((o) => (
                        <option
                          key={o.value || "empty"}
                          value={o.value}
                          disabled={o.value === ""}
                        >
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-silver mb-2"
                    >
                      Mensaje
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={5}
                      className="w-full rounded-xl border border-dark-border bg-dark-surface px-4 py-3 text-white placeholder:text-silver/40 focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold/30 resize-y min-h-[120px]"
                      placeholder="Cuéntanos en qué podemos ayudarte..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-10 py-3.5 rounded-full bg-gradient-to-r from-gold to-gold-soft text-dark font-bold hover:shadow-lg hover:shadow-gold/25 hover:-translate-y-0.5 transition-all duration-300"
                  >
                    Enviar mensaje
                  </button>
                  {sent && (
                    <p className="text-gold-soft text-sm">
                      ¡Gracias! Hemos recibido tu mensaje (demostración: en
                      producción se conectaría a un backend o servicio de
                      correo).
                    </p>
                  )}
                </form>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll
              className="lg:col-span-2"
              direction="right"
              delay={0.1}
            >
              <div className="space-y-8">
                <div className="rounded-2xl border border-dark-border bg-dark-surface p-6 sm:p-8">
                  <h3 className="text-lg font-bold font-[family-name:var(--font-heading)] text-white mb-6">
                    Datos de contacto
                  </h3>
                  <ul className="space-y-5 text-silver/80">
                    <li className="flex gap-3">
                      <Mail className="shrink-0 text-gold mt-0.5" size={20} />
                      <div>
                        <p className="text-xs uppercase tracking-wider text-silver/50 mb-0.5">
                          Email
                        </p>
                        <a
                          href="mailto:contacto@juntosymas.do"
                          className="text-white hover:text-gold transition-colors"
                        >
                          contacto@juntosymas.do
                        </a>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <Phone className="shrink-0 text-gold mt-0.5" size={20} />
                      <div>
                        <p className="text-xs uppercase tracking-wider text-silver/50 mb-0.5">
                          Teléfono
                        </p>
                        <a
                          href="tel:+18095551234"
                          className="text-white hover:text-gold transition-colors"
                        >
                          +1 (809) 555-1234
                        </a>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <MapPin
                        className="shrink-0 text-gold mt-0.5"
                        size={20}
                      />
                      <div>
                        <p className="text-xs uppercase tracking-wider text-silver/50 mb-0.5">
                          Dirección
                        </p>
                        <p className="text-white/90 leading-relaxed">
                          Av. Francia esq. Avenida Estados Unidos, Punta Cana,
                          La Altagracia, República Dominicana
                        </p>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <MessageCircle
                        className="shrink-0 text-gold mt-0.5"
                        size={20}
                      />
                      <div>
                        <p className="text-xs uppercase tracking-wider text-silver/50 mb-0.5">
                          WhatsApp
                        </p>
                        <a
                          href="https://wa.me/18095551234"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white hover:text-gold transition-colors"
                        >
                          +1 (809) 555-1234
                        </a>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-dark-border bg-dark-card p-6 sm:p-8">
                  <h3 className="text-lg font-bold font-[family-name:var(--font-heading)] text-white mb-4">
                    Redes sociales
                  </h3>
                  <p className="text-silver/65 text-sm mb-5">
                    Síguenos para clips, detrás de cámaras y anuncios de
                    invitados.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-dark-border text-silver hover:text-white hover:border-gold/40 hover:bg-gold/5 transition-all"
                      aria-label="Instagram"
                    >
                      <Share2 size={20} className="text-gold" />
                      Instagram
                    </a>
                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-dark-border text-silver hover:text-white hover:border-gold/40 hover:bg-gold/5 transition-all"
                      aria-label="Facebook"
                    >
                      <Users size={20} className="text-gold" />
                      Facebook
                    </a>
                    <a
                      href="https://youtube.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-dark-border text-silver hover:text-white hover:border-gold/40 hover:bg-gold/5 transition-all"
                      aria-label="YouTube"
                    >
                      <PlayCircle size={20} className="text-gold" />
                      YouTube
                    </a>
                  </div>
                </div>

                <div className="rounded-2xl border border-dark-border overflow-hidden bg-dark-surface aspect-[4/3] min-h-[200px] flex items-center justify-center">
                  <div className="text-center p-6">
                    <MapPin
                      className="mx-auto text-gold/60 mb-3"
                      size={40}
                    />
                    <p className="text-silver/50 text-sm font-medium">
                      Mapa — Punta Cana
                    </p>
                    <p className="text-silver/40 text-xs mt-2 max-w-[200px] mx-auto">
                      Placeholder: integra Google Maps o Mapbox con las
                      coordenadas de tu estudio.
                    </p>
                  </div>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>
    </>
  );
}
