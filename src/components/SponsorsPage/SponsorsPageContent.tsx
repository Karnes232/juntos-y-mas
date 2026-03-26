"use client";

import Link from "next/link";
import {
  BarChart3,
  Eye,
  Users,
  Radio,
  Check,
  Building2,
  Mail,
} from "lucide-react";
import { motion } from "framer-motion";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import SectionHeading from "@/components/ui/SectionHeading";

const stats = [
  { icon: Eye, value: "2.5M+", label: "Impresiones trimestrales (estimado)" },
  { icon: Users, value: "180K+", label: "Seguidores combinados" },
  { icon: Radio, value: "45+", label: "Episodios por temporada" },
  { icon: BarChart3, value: "62%", label: "Audiencia 25–54 años" },
];

const tiers = [
  {
    name: "Bronce",
    price: "RD$ 12,500",
    period: "/ mes",
    description: "Presencia visible para marcas que inician su relación con el programa.",
    features: [
      "Logo en créditos del episodio (rolling)",
      "Mención verbal estándar (15 s) en 2 episodios/mes",
      "Kit digital de assets para redes del patrocinador",
      "Reporte básico de exposición",
    ],
    highlighted: false,
  },
  {
    name: "Plata",
    price: "RD$ 28,000",
    period: "/ mes",
    description: "Mayor protagonismo en pantalla y activaciones digitales coordinadas.",
    features: [
      "Todo lo incluido en Bronce",
      "Segmento dedicado (60 s) en 4 episodios/mes",
      "Banner en newsletter oficial",
      "Publicación conjunta en redes (2 al mes)",
      "Prioridad en eventos especiales en Punta Cana",
    ],
    highlighted: true,
  },
  {
    name: "Oro",
    price: "RD$ 55,000",
    period: "/ mes",
    description: "Asociación premium con integración creativa y storytelling de marca.",
    features: [
      "Todo lo incluido en Plata",
      "Episodio temático co-creado con la marca (1/trimestre)",
      "Product placement orgánico acordado con producción",
      "Entrevista corta con vocero de marca (opcional)",
      "Dashboard de métricas y reunión trimestral con el equipo",
    ],
    highlighted: false,
  },
];

const logoPlaceholders = Array.from({ length: 8 }, (_, i) => ({
  id: `sponsor-logo-${i}`,
  label: `Marca aliada ${i + 1}`,
}));

export default function SponsorsPageContent() {
  return (
    <>
      <section className="relative pt-28 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-deep/40 via-dark to-dark" />
        <div className="absolute top-24 left-1/4 w-80 h-80 bg-gold/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[300px] bg-purple-accent/15 rounded-full blur-[120px]" />
        <div className="relative z-10 mx-auto max-w-7xl container-padding">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 text-gold text-sm font-semibold tracking-widest uppercase mb-4">
              <Building2 size={18} />
              Patrocinios
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-[family-name:var(--font-heading)] text-white leading-tight">
              Asóciate con el{" "}
              <span className="gradient-text">talk show</span> que conecta al
              Caribe
            </h1>
            <p className="mt-6 text-lg text-silver/75 leading-relaxed">
              Juntos y Más ofrece espacios de patrocinio flexibles para marcas
              que buscan cercanía, prestigio y alcance en Punta Cana, República
              Dominicana y audiencia hispana en el exterior.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 border-y border-dark-border bg-dark-card">
        <div className="mx-auto max-w-7xl container-padding">
          <AnimateOnScroll>
            <SectionHeading
              accent="Audiencia"
              title="Números que respaldan cada pauta"
              subtitle="Cifras orientativas para planificación de medios; ajustamos reportes según tu campaña."
            />
          </AnimateOnScroll>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <AnimateOnScroll key={s.label} delay={i * 0.06}>
                <div className="rounded-2xl border border-dark-border bg-dark-surface p-6 text-center hover:border-gold/25 transition-colors">
                  <s.icon
                    className="mx-auto text-gold mb-3"
                    size={28}
                  />
                  <p className="text-3xl font-black font-[family-name:var(--font-heading)] text-white">
                    {s.value}
                  </p>
                  <p className="text-silver/60 text-sm mt-2 leading-snug">
                    {s.label}
                  </p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32">
        <div className="mx-auto max-w-7xl container-padding">
          <AnimateOnScroll>
            <SectionHeading
              accent="Planes"
              title="Niveles de patrocinio"
              subtitle="Bronce, Plata y Oro — elige el alcance que mejor se alinea con tus objetivos de marca."
            />
          </AnimateOnScroll>
          <div className="grid lg:grid-cols-3 gap-8 items-stretch">
            {tiers.map((tier, i) => (
              <AnimateOnScroll key={tier.name} delay={i * 0.1}>
                <div
                  className={`h-full flex flex-col rounded-2xl border p-8 ${
                    tier.highlighted
                      ? "border-gold/50 bg-gradient-to-b from-purple-deep/35 to-dark-card shadow-xl shadow-gold/10 scale-[1.02] lg:scale-105 z-[1]"
                      : "border-dark-border bg-dark-surface"
                  }`}
                >
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-white">
                      {tier.name}
                    </h3>
                    <p className="mt-4 text-silver/65 text-sm leading-relaxed">
                      {tier.description}
                    </p>
                    <div className="mt-6 flex items-baseline gap-1 flex-wrap">
                      <span className="text-4xl font-black text-gold font-[family-name:var(--font-heading)]">
                        {tier.price}
                      </span>
                      <span className="text-silver/50 text-sm">
                        {tier.period}
                      </span>
                    </div>
                  </div>
                  <ul className="space-y-3 flex-1 mb-8">
                    {tier.features.map((f) => (
                      <li key={f} className="flex gap-3 text-sm text-silver/80">
                        <Check
                          className="shrink-0 text-gold-soft mt-0.5"
                          size={18}
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contacto"
                    className={`block text-center py-3.5 rounded-full font-bold transition-all duration-300 ${
                      tier.highlighted
                        ? "bg-gradient-to-r from-gold to-gold-soft text-dark hover:shadow-lg hover:shadow-gold/30"
                        : "border-2 border-gold/35 text-gold hover:bg-gold/10"
                    }`}
                  >
                    Solicitar propuesta
                  </Link>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
          <AnimateOnScroll delay={0.2}>
            <p className="text-center text-silver/50 text-sm mt-10 max-w-2xl mx-auto">
              Precios orientativos; paquetes personalizados, cortesías y
              co-producciones se cotizan según temporada y disponibilidad de
              inventario.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      <section className="py-32 bg-dark-surface border-t border-dark-border">
        <div className="mx-auto max-w-7xl container-padding">
          <AnimateOnScroll>
            <SectionHeading
              accent="Aliados"
              title="Marcas que confían en nosotros"
              subtitle="Área reservada para logotipos de patrocinadores actuales."
            />
          </AnimateOnScroll>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8">
            {logoPlaceholders.map((logo, i) => (
              <AnimateOnScroll key={logo.id} delay={i * 0.05}>
                <div className="aspect-[3/2] rounded-xl border border-dashed border-dark-border bg-dark-card flex items-center justify-center text-silver/35 text-xs font-medium text-center px-3">
                  {logo.label}
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-deep/25 to-dark" />
        <div className="relative z-10 mx-auto max-w-7xl container-padding">
          <AnimateOnScroll>
            <div className="max-w-3xl mx-auto text-center rounded-3xl border border-gold/25 bg-dark-card/90 glass-effect px-8 py-14 sm:px-14">
              <Mail className="mx-auto text-gold mb-5" size={40} />
              <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-heading)] text-white mb-4">
                ¿Listo para activar tu marca en pantalla?
              </h2>
              <p className="text-silver/70 leading-relaxed mb-8">
                Nuestro equipo comercial en Punta Cana prepara decks,
                integraciones creativas y calendarios de pauta a la medida de tu
                campaña.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/contacto"
                  className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full bg-gradient-to-r from-gold to-gold-soft text-dark font-bold hover:shadow-xl hover:shadow-gold/25 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <Mail size={20} />
                  Escribir a patrocinios
                </Link>
                <a
                  href="mailto:patrocinios@juntosymas.do"
                  className="text-gold hover:text-gold-soft text-sm font-semibold transition-colors"
                >
                  patrocinios@juntosymas.do
                </a>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  );
}
