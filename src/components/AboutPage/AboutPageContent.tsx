"use client";

import Image from "next/image";
import {
  Heart,
  Sparkles,
  Users,
  Mic2,
  Compass,
  Shield,
  Lightbulb,
  Globe2,
  Film,
  Music,
  Briefcase,
  Palette,
} from "lucide-react";
import { motion } from "framer-motion";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import SectionHeading from "@/components/ui/SectionHeading";
import YouTubeEmbed from "@/components/ui/YouTubeEmbed";

const values = [
  {
    icon: Heart,
    title: "Autenticidad",
    text: "Conversaciones reales, sin guiones forzados ni máscaras.",
  },
  {
    icon: Users,
    title: "Comunidad",
    text: "Ponemos en el centro las voces de Punta Cana y el Caribe.",
  },
  {
    icon: Sparkles,
    title: "Excelencia",
    text: "Producción cuidada para honrar a cada invitado y espectador.",
  },
  {
    icon: Shield,
    title: "Respeto",
    text: "Un espacio seguro donde las historias se cuentan con dignidad.",
  },
];

const topics = [
  { icon: Briefcase, label: "Emprendimiento y negocios locales" },
  { icon: Palette, label: "Arte, cultura y tradiciones dominicanas" },
  { icon: Music, label: "Música y entretenimiento" },
  { icon: Globe2, label: "Turismo sostenible y desarrollo regional" },
  { icon: Lightbulb, label: "Innovación y proyectos sociales" },
  { icon: Film, label: "Cine, medios y narrativas caribeñas" },
];

export default function AboutPageContent() {
  return (
    <>
      <section className="relative min-h-[70vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={`https://picsum.photos/800/1000?random=${encodeURIComponent("about-hero")}`}
            alt="Juntos y Más — estudio y ambiente del programa"
            fill
            className="object-cover scale-105 sm:scale-100"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/85 to-purple-deep/50" />
          <div className="absolute inset-0 bg-gradient-to-r from-purple-deep/40 to-transparent" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl container-padding pb-16 sm:pb-24 pt-32 w-full">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block text-gold text-sm font-semibold tracking-widest uppercase mb-4">
              Sobre el programa
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-[family-name:var(--font-heading)] text-white leading-tight max-w-3xl">
              Juntos y Más:{" "}
              <span className="gradient-text">historias que inspiran</span>
            </h1>
            <p className="mt-6 text-lg text-silver/80 max-w-2xl leading-relaxed">
              Desde Punta Cana, celebramos las voces que transforman comunidades
              y acercan el Caribe al mundo.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 relative overflow-hidden bg-dark">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-accent/10 rounded-full blur-[120px]" />
        <div className="relative z-10 mx-auto max-w-7xl container-padding">
          <AnimateOnScroll>
            <SectionHeading
              accent="Origen"
              title="Una idea que nació en el corazón del Caribe"
              subtitle="Juntos y Más surgió del deseo de crear un espacio televisivo donde la cercanía y la calidez fueran tan importantes como el mensaje."
            />
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.1}>
            <div className="max-w-3xl mx-auto space-y-5 text-silver/75 text-lg leading-relaxed">
              <p>
                En los sets frente al mar y entre conversaciones informales,
                entendimos que el público hambriento de contenido genuino merecía
                un talk show que sonara a vecinos, a familia, a futuro compartido.
                Así nació <strong className="text-white">Juntos y Más</strong>,
                con el horizonte de Punta Cana como testigo y la diversidad
                dominicana como bandera.
              </p>
              <p>
                Cada episodio es un encuentro: risas, reflexión y ese “algo más”
                que solo ocurre cuando las personas se sienten escuchadas.
              </p>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      <section className="py-20 bg-dark-card border-y border-dark-border">
        <div className="mx-auto max-w-7xl container-padding">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-stretch">
            <AnimateOnScroll direction="left">
              <div className="h-full rounded-2xl border border-dark-border bg-dark-surface p-8 sm:p-10 glass-effect">
                <div className="flex items-center gap-3 text-gold mb-4">
                  <Compass size={28} />
                  <span className="text-sm font-semibold tracking-widest uppercase">
                    Misión
                  </span>
                </div>
                <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-white mb-4">
                  Dar voz a quien construye el mañana
                </h3>
                <p className="text-silver/70 leading-relaxed">
                  Inspirar a la audiencia con relatos de esfuerzo, creatividad y
                  servicio, mostrando que en Punta Cana y en toda la región hay
                  talento listo para brillar en pantalla y en la vida real.
                </p>
              </div>
            </AnimateOnScroll>
            <AnimateOnScroll direction="right" delay={0.15}>
              <div className="h-full rounded-2xl border border-gold/20 bg-gradient-to-br from-purple-deep/40 to-dark-surface p-8 sm:p-10">
                <div className="flex items-center gap-3 text-gold-soft mb-4">
                  <Mic2 size={28} />
                  <span className="text-sm font-semibold tracking-widest uppercase">
                    Visión
                  </span>
                </div>
                <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-white mb-4">
                  Ser el talk show de referencia en español
                </h3>
                <p className="text-silver/70 leading-relaxed">
                  Consolidarnos como el programa que conecta al Caribe con
                  audiencias globales, con producción impecable, invitados
                  memorables y conversaciones que perduran mucho después del
                  corte comercial.
                </p>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-deep/25 via-dark to-dark" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gold/5 rounded-full blur-[150px]" />
        <div className="relative z-10 mx-auto max-w-7xl container-padding">
          <AnimateOnScroll>
            <SectionHeading
              accent="Conducción"
              title="Las voces detrás del programa"
              subtitle="Dos personalidades complementarias que juntas crean el espacio perfecto para conversaciones memorables."
            />
          </AnimateOnScroll>

          <div className="grid md:grid-cols-2 gap-10 lg:gap-14">
            <AnimateOnScroll direction="left">
              <div className="group rounded-2xl border border-dark-border bg-dark-card overflow-hidden hover:border-purple-accent/30 transition-all duration-500">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={`https://picsum.photos/800/1000?random=${encodeURIComponent("host-1")}`}
                    alt="Presentador de Juntos y Más"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-card via-dark-card/40 to-transparent" />
                </div>
                <div className="p-8">
                  <span className="inline-block px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-xs font-semibold tracking-wider uppercase mb-4">
                    Co-Presentador
                  </span>
                  <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-white mb-1">
                    Nombre del Presentador
                  </h3>
                  <p className="text-gold-soft text-sm font-medium mb-5">
                    Periodista & Comunicador
                  </p>
                  <p className="text-silver/70 leading-relaxed mb-4">
                    Con más de una década de experiencia en medios de comunicación
                    y un conocimiento profundo de la realidad dominicana, aporta al
                    programa una visión analítica sin perder la cercanía. Su
                    curiosidad genuina hace que cada invitado se sienta en
                    confianza.
                  </p>
                  <p className="text-silver/70 leading-relaxed">
                    Cree firmemente en el poder de las historias para transformar
                    comunidades y en que Punta Cana tiene mucho más que ofrecer
                    que playas paradisíacas.
                  </p>
                </div>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll direction="right" delay={0.15}>
              <div className="group rounded-2xl border border-dark-border bg-dark-card overflow-hidden hover:border-gold/30 transition-all duration-500">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={`https://picsum.photos/800/1000?random=${encodeURIComponent("host-2")}`}
                    alt="Presentadora de Juntos y Más"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-card via-dark-card/40 to-transparent" />
                </div>
                <div className="p-8">
                  <span className="inline-block px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-xs font-semibold tracking-wider uppercase mb-4">
                    Co-Presentadora
                  </span>
                  <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-white mb-1">
                    Nombre de la Presentadora
                  </h3>
                  <p className="text-gold-soft text-sm font-medium mb-5">
                    Productora & Especialista en Cultura
                  </p>
                  <p className="text-silver/70 leading-relaxed mb-4">
                    Apasionada por las artes, la cultura caribeña y las narrativas
                    que conectan generaciones, aporta al programa una energía
                    vibrante y una sensibilidad única para descubrir el lado humano
                    de cada historia.
                  </p>
                  <p className="text-silver/70 leading-relaxed">
                    Su trayectoria en producción televisiva y su compromiso con la
                    comunidad de Punta Cana la convierten en la voz perfecta para
                    guiar conversaciones que dejan huella.
                  </p>
                </div>
              </div>
            </AnimateOnScroll>
          </div>

          <AnimateOnScroll delay={0.3}>
            <div className="mt-16 p-8 sm:p-10 rounded-2xl bg-gradient-to-r from-purple-deep/40 via-dark-surface to-purple-deep/40 border border-dark-border text-center">
              <p className="text-xl sm:text-2xl font-[family-name:var(--font-accent)] text-gold-soft leading-relaxed max-w-2xl mx-auto">
                &ldquo;La magia no está en las preguntas, sino en lo que ocurre
                cuando dos personas de verdad se escuchan.&rdquo;
              </p>
              <p className="text-silver/50 text-sm mt-4">
                — Los presentadores de Juntos y Más
              </p>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      <section className="py-32 bg-dark-surface border-t border-dark-border">
        <div className="mx-auto max-w-7xl container-padding">
          <AnimateOnScroll>
            <SectionHeading
              accent="Valores"
              title="Lo que nos guía en cada transmisión"
            />
          </AnimateOnScroll>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <AnimateOnScroll key={v.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-dark-border bg-dark-card p-6 hover:border-gold/25 transition-colors duration-300">
                  <v.icon className="text-gold mb-4" size={32} />
                  <h3 className="text-lg font-bold font-[family-name:var(--font-heading)] text-white mb-2">
                    {v.title}
                  </h3>
                  <p className="text-silver/65 text-sm leading-relaxed">
                    {v.text}
                  </p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[100px]" />
        <div className="relative z-10 mx-auto max-w-7xl container-padding">
          <AnimateOnScroll>
            <SectionHeading
              accent="Agenda"
              title="Temas que cubrimos en el programa"
              subtitle="Historias diversas con un hilo común: el orgullo por nuestras raíces y las ganas de seguir creciendo."
            />
          </AnimateOnScroll>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {topics.map((t, i) => (
              <AnimateOnScroll key={t.label} delay={i * 0.06}>
                <div className="flex items-start gap-4 rounded-xl border border-dark-border bg-dark-card/80 px-5 py-4">
                  <div className="shrink-0 rounded-lg bg-purple-deep/50 p-2.5 border border-purple-accent/30">
                    <t.icon className="text-gold-soft" size={22} />
                  </div>
                  <p className="text-silver/80 text-sm sm:text-base leading-snug pt-1">
                    {t.label}
                  </p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 bg-dark-card border-t border-dark-border">
        <div className="mx-auto max-w-7xl container-padding">
          <AnimateOnScroll>
            <SectionHeading
              accent="Tráiler"
              title="Revive la energía de Juntos y Más"
              subtitle="Un adelanto del tono, el set y las conversaciones que nos definen."
            />
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.1}>
            <YouTubeEmbed
              videoId="ocGJWc2F1Yk"
              title="Tráiler — Juntos y Más"
              className="max-w-4xl mx-auto"
            />
          </AnimateOnScroll>
        </div>
      </section>
    </>
  );
}
