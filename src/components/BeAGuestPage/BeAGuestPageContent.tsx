"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import {
  Star,
  Tv,
  Users,
  TrendingUp,
  Quote,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import SectionHeading from "@/components/ui/SectionHeading";

const benefits = [
  {
    icon: Tv,
    title: "Visibilidad nacional",
    text: "Llega a miles de espectadores en República Dominicana y la diáspora.",
  },
  {
    icon: Users,
    title: "Conexión auténtica",
    text: "Comparte tu historia en un formato cercano, sin perder tu voz.",
  },
  {
    icon: TrendingUp,
    title: "Impulso a tu marca",
    text: "Ideal para emprendedores, artistas y líderes que quieren crecer.",
  },
  {
    icon: Sparkles,
    title: "Producción premium",
    text: "Equipo profesional, iluminación y postproducción de calidad broadcast.",
  },
];

const testimonials = [
  {
    name: "María Elena Vásquez",
    role: "Chef y empresaria gastronómica",
    quote:
      "Fui tratada con un respeto increíble. El equipo hizo que mi mensaje sonara claro y emotivo. Las ventas en mi restaurante subieron tras el episodio.",
    seed: "guest-t1",
  },
  {
    name: "Javier Morales",
    role: "Fundador de ONG ambiental",
    quote:
      "Por fin un espacio donde la causa social no queda en clichés. Me sentí escuchado y conecté con donantes nuevos.",
    seed: "guest-t2",
  },
  {
    name: "Laura Campos",
    role: "Cantautora",
    quote:
      "La energía del set es única. Salí con nuevos fans y con la confianza de que mi música llegó donde tenía que llegar.",
    seed: "guest-t3",
  },
];

export default function BeAGuestPageContent() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <>
      <section className="relative min-h-[62vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={`https://picsum.photos/1920/1080?random=${encodeURIComponent("be-guest-hero")}`}
            alt="Ser invitado en Juntos y Más"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dark via-dark/90 to-purple-deep/50" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl container-padding py-32 w-full">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 text-gold text-sm font-semibold tracking-widest uppercase mb-4">
              <Star size={16} className="text-gold-soft" />
              Ser invitado
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-[family-name:var(--font-heading)] text-white leading-tight">
              Tu historia merece{" "}
              <span className="font-[family-name:var(--font-accent)] text-5xl sm:text-6xl lg:text-7xl gradient-text">
                el escenario
              </span>
            </h1>
            <p className="mt-6 text-lg text-silver/80 leading-relaxed">
              Juntos y Más abre sus puertas a voces que inspiran desde Punta
              Cana. Si tienes un proyecto, una causa o un talento que el país
              debería conocer, queremos escucharte.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-32 bg-dark border-y border-dark-border">
        <div className="mx-auto max-w-7xl container-padding">
          <AnimateOnScroll>
            <SectionHeading
              accent="Por qué participar"
              title="Beneficios de ser invitado"
              subtitle="No es solo una entrevista: es una experiencia diseñada para destacar lo mejor de ti o tu organización."
            />
          </AnimateOnScroll>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((b, i) => (
              <AnimateOnScroll key={b.title} delay={i * 0.07}>
                <div className="h-full rounded-2xl border border-dark-border bg-dark-card p-6 hover:border-purple-accent/40 transition-colors duration-300">
                  <div className="w-12 h-12 rounded-xl gradient-purple flex items-center justify-center mb-4">
                    <b.icon className="text-white" size={24} />
                  </div>
                  <h3 className="text-lg font-bold font-[family-name:var(--font-heading)] text-white mb-2">
                    {b.title}
                  </h3>
                  <p className="text-silver/65 text-sm leading-relaxed">
                    {b.text}
                  </p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 relative overflow-hidden">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-purple-accent/10 rounded-full blur-[120px]" />
        <div className="relative z-10 mx-auto max-w-7xl container-padding">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <AnimateOnScroll direction="left">
              <SectionHeading
                accent="Solicitud"
                title="Completa tu postulación"
                subtitle="Revisamos cada propuesta con cuidado. Los campos marcados con * son obligatorios."
                centered={false}
              />
              <div className="-mt-6 rounded-2xl border border-dark-border bg-dark-surface p-6 sm:p-8 glass-effect">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="guest-name"
                        className="block text-sm font-medium text-silver mb-1.5"
                      >
                        Nombre completo *
                      </label>
                      <input
                        id="guest-name"
                        name="name"
                        required
                        className="w-full rounded-xl border border-dark-border bg-dark-card px-4 py-3 text-white placeholder:text-silver/40 focus:outline-none focus:ring-2 focus:ring-gold/40"
                        placeholder="Tu nombre"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="guest-email"
                        className="block text-sm font-medium text-silver mb-1.5"
                      >
                        Email *
                      </label>
                      <input
                        id="guest-email"
                        name="email"
                        type="email"
                        required
                        className="w-full rounded-xl border border-dark-border bg-dark-card px-4 py-3 text-white placeholder:text-silver/40 focus:outline-none focus:ring-2 focus:ring-gold/40"
                        placeholder="correo@ejemplo.com"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="guest-phone"
                        className="block text-sm font-medium text-silver mb-1.5"
                      >
                        Teléfono / WhatsApp *
                      </label>
                      <input
                        id="guest-phone"
                        name="phone"
                        type="tel"
                        required
                        className="w-full rounded-xl border border-dark-border bg-dark-card px-4 py-3 text-white placeholder:text-silver/40 focus:outline-none focus:ring-2 focus:ring-gold/40"
                        placeholder="+1 (809) ..."
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="guest-occupation"
                        className="block text-sm font-medium text-silver mb-1.5"
                      >
                        Ocupación o proyecto *
                      </label>
                      <input
                        id="guest-occupation"
                        name="occupation"
                        required
                        className="w-full rounded-xl border border-dark-border bg-dark-card px-4 py-3 text-white placeholder:text-silver/40 focus:outline-none focus:ring-2 focus:ring-gold/40"
                        placeholder="Ej. diseñador, médico, fundador..."
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="guest-social"
                      className="block text-sm font-medium text-silver mb-1.5"
                    >
                      Redes sociales (enlaces)
                    </label>
                    <input
                      id="guest-social"
                      name="social"
                      type="url"
                      className="w-full rounded-xl border border-dark-border bg-dark-card px-4 py-3 text-white placeholder:text-silver/40 focus:outline-none focus:ring-2 focus:ring-gold/40"
                      placeholder="Instagram, TikTok, web..."
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="guest-topic"
                      className="block text-sm font-medium text-silver mb-1.5"
                    >
                      Tema o ángulo sugerido *
                    </label>
                    <textarea
                      id="guest-topic"
                      name="topic"
                      required
                      rows={3}
                      className="w-full rounded-xl border border-dark-border bg-dark-card px-4 py-3 text-white placeholder:text-silver/40 focus:outline-none focus:ring-2 focus:ring-gold/40 resize-y"
                      placeholder="¿Sobre qué te gustaría conversar en el programa?"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="guest-why"
                      className="block text-sm font-medium text-silver mb-1.5"
                    >
                      ¿Por qué quieres estar en Juntos y Más? *
                    </label>
                    <textarea
                      id="guest-why"
                      name="why"
                      required
                      rows={4}
                      className="w-full rounded-xl border border-dark-border bg-dark-card px-4 py-3 text-white placeholder:text-silver/40 focus:outline-none focus:ring-2 focus:ring-gold/40 resize-y"
                      placeholder="Cuéntanos qué aportarías a la audiencia y por qué ahora es el momento."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-10 py-3.5 rounded-full bg-gradient-to-r from-gold to-gold-soft text-dark font-bold hover:shadow-lg hover:shadow-gold/25 hover:-translate-y-0.5 transition-all duration-300"
                  >
                    Enviar solicitud
                  </button>
                  {sent && (
                    <p className="text-gold-soft text-sm">
                      ¡Recibimos tu postulación! (Demo: conecta este formulario a
                      tu API o email transaccional.)
                    </p>
                  )}
                </form>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll direction="right" delay={0.12}>
              <div className="lg:sticky lg:top-28 space-y-8">
                <div className="rounded-2xl border border-gold/20 bg-gradient-to-br from-purple-deep/30 to-dark-card p-8">
                  <h3 className="text-xl font-bold font-[family-name:var(--font-heading)] text-white mb-3">
                    ¿Qué sigue?
                  </h3>
                  <ol className="list-decimal list-inside space-y-3 text-silver/75 text-sm leading-relaxed">
                    <li>Revisamos tu propuesta en 5 a 10 días hábiles.</li>
                    <li>
                      Si hay fit editorial, coordinamos una llamada breve con
                      producción.
                    </li>
                    <li>
                      Definimos fecha, logística en Punta Cana y guía de
                      contenido.
                    </li>
                  </ol>
                </div>
                <div className="relative aspect-video rounded-2xl overflow-hidden border border-dark-border">
                  <Image
                    src={`https://picsum.photos/800/450?random=${encodeURIComponent("be-guest-set")}`}
                    alt="Set de Juntos y Más"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/80 to-transparent" />
                  <p className="absolute bottom-4 left-4 right-4 text-sm text-silver/90">
                    Estudio en Punta Cana — ambiente pensado para conversaciones
                    íntimas y elegantes.
                  </p>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      <section className="py-32 bg-dark-card border-t border-dark-border">
        <div className="mx-auto max-w-7xl container-padding">
          <AnimateOnScroll>
            <SectionHeading
              accent="Testimonios"
              title="Invitados que ya pasaron por el sofá"
              subtitle="Voces reales de quienes compartieron su trayectoria con nosotros."
            />
          </AnimateOnScroll>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <AnimateOnScroll key={t.name} delay={i * 0.1}>
                <article className="h-full flex flex-col rounded-2xl border border-dark-border bg-dark-surface overflow-hidden">
                  <div className="relative h-44">
                    <Image
                      src={`https://picsum.photos/800/1000?random=${encodeURIComponent(t.seed)}`}
                      alt={t.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-surface to-transparent" />
                    <Quote
                      className="absolute bottom-3 right-3 text-gold/40"
                      size={36}
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <p className="text-silver/80 text-sm leading-relaxed flex-1">
                      “{t.quote}”
                    </p>
                    <div className="mt-6 pt-4 border-t border-dark-border">
                      <p className="font-semibold text-white font-[family-name:var(--font-heading)]">
                        {t.name}
                      </p>
                      <p className="text-gold/80 text-xs mt-1">{t.role}</p>
                    </div>
                  </div>
                </article>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
