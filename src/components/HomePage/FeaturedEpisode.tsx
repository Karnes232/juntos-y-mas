"use client";

import Link from "next/link";
import { Play, Calendar, Clock, User } from "lucide-react";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import YouTubeEmbed from "@/components/ui/YouTubeEmbed";

export default function FeaturedEpisode() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-purple-deep/20 to-dark" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll>
          <span className="inline-block text-gold text-sm font-semibold tracking-widest uppercase mb-3">
            Episodio Destacado
          </span>
        </AnimateOnScroll>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <AnimateOnScroll direction="left">
            <YouTubeEmbed videoId="ocGJWc2F1Yk" title="Episodio Destacado" />
          </AnimateOnScroll>

          <AnimateOnScroll direction="right" delay={0.2}>
            <div>
              <div className="flex flex-wrap items-center gap-4 mb-4">
                <span className="px-3 py-1 rounded-full bg-purple-accent/30 text-purple-glow text-xs font-semibold">
                  EP. 24
                </span>
                <span className="flex items-center gap-1 text-silver/60 text-xs">
                  <Calendar size={12} /> 15 Mar 2026
                </span>
                <span className="flex items-center gap-1 text-silver/60 text-xs">
                  <Clock size={12} /> 52 min
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-heading)] text-white mb-4 leading-tight">
                El Futuro del Turismo en
                <span className="gradient-text"> Punta Cana</span>
              </h2>

              <div className="flex items-center gap-3 mb-6">
                <User size={16} className="text-gold" />
                <span className="text-gold font-medium">
                  Con María Elena Rodríguez
                </span>
              </div>

              <p className="text-silver/70 leading-relaxed mb-8">
                Una conversación profunda sobre el crecimiento turístico, la
                sostenibilidad y las oportunidades que están transformando la
                región. Descubre cómo Punta Cana se está reinventando para las
                nuevas generaciones de viajeros.
              </p>

              <div className="flex flex-wrap gap-3 mb-8">
                {["Turismo", "Sostenibilidad", "Economía", "Cultura"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-dark-surface border border-dark-border text-silver/70 text-xs"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>

              <Link
                href="/episodios/futuro-turismo-punta-cana"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-gold to-gold-soft text-dark font-bold hover:shadow-lg hover:shadow-gold/30 hover:-translate-y-0.5 transition-all duration-300"
              >
                <Play size={16} fill="currentColor" />
                Ver Episodio Completo
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
