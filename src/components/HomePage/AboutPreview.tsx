"use client";

import Image from "next/image";
import Link from "next/link";
import { Mic, Users, Globe, Heart } from "lucide-react";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

const stats = [
  { icon: Mic, value: "100+", label: "Episodios" },
  { icon: Users, value: "80+", label: "Invitados" },
  { icon: Globe, value: "15K+", label: "Seguidores" },
  { icon: Heart, value: "50K+", label: "Reproducciones" },
];

export default function AboutPreview() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-deep/30 via-dark to-dark" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-accent/10 rounded-full blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl container-padding">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <AnimateOnScroll direction="left">
            <div className="relative">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-dark-border shadow-2xl">
                <Image
                  src="https://picsum.photos/800/1000?random=0.about"
                  alt="Sobre Juntos y Más"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-deep/60 to-transparent" />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 rounded-2xl overflow-hidden border-4 border-dark shadow-xl hidden md:block">
                <Image
                  src="https://picsum.photos/400/400?random=0.aboutsmall"
                  alt="Detrás de cámaras"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll direction="right" delay={0.2}>
            <div>
              <span className="inline-block text-gold text-sm font-semibold tracking-widest uppercase mb-3">
                Nuestra Historia
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-heading)] text-white mb-6 leading-tight">
                Más que un programa,{" "}
                <span className="gradient-text">una comunidad</span>
              </h2>
              <p className="text-silver/70 leading-relaxed mb-4">
                <strong className="text-white">Juntos y Más</strong> nació de la
                pasión por las conversaciones auténticas y el deseo de dar voz a
                las historias que importan. Desde Punta Cana, conectamos con
                personas que están transformando sus comunidades.
              </p>
              <p className="text-silver/70 leading-relaxed mb-8">
                Cada episodio es una ventana al talento, la cultura y la energía
                del Caribe. Creemos en el poder de las palabras para inspirar
                cambios y construir puentes.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mb-10">
                {stats.map((stat, i) => (
                  <div key={stat.label} className="text-center">
                    <stat.icon
                      size={24}
                      className="text-gold mx-auto mb-2"
                    />
                    <p className="text-2xl font-bold text-white font-[family-name:var(--font-heading)]">
                      {stat.value}
                    </p>
                    <p className="text-silver/60 text-xs mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>

              <Link
                href="/sobre-el-programa"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border-2 border-gold/30 text-gold font-semibold hover:bg-gold/10 hover:border-gold/50 hover:-translate-y-0.5 transition-all duration-300"
              >
                Conoce Nuestra Historia
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
