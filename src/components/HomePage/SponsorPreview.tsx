"use client";

import Link from "next/link";
import { Handshake, TrendingUp, Eye, Award } from "lucide-react";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

const benefits = [
  {
    icon: Eye,
    title: "Visibilidad",
    description: "Alcance en plataformas digitales y televisión local.",
  },
  {
    icon: TrendingUp,
    title: "Crecimiento",
    description: "Asocia tu marca con contenido de calidad y relevancia.",
  },
  {
    icon: Handshake,
    title: "Conexión",
    description: "Conecta directamente con una audiencia comprometida.",
  },
  {
    icon: Award,
    title: "Prestigio",
    description: "Posiciona tu marca junto a líderes de opinión.",
  },
];

export default function SponsorPreview() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-purple-deep via-purple-accent/80 to-purple-deep" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(212,175,55,0.15),transparent_60%)]" />

      <div className="relative z-10 mx-auto max-w-7xl container-padding text-center">
        <AnimateOnScroll>
          <span className="inline-block text-gold text-sm font-semibold tracking-widest uppercase mb-3">
            Patrocinadores
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-heading)] text-white mb-4 leading-tight">
            Hagamos algo <span className="gradient-text">increíble juntos</span>
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto mb-12">
            Únete a las marcas que confían en nosotros para conectar con una
            audiencia apasionada y comprometida.
          </p>
        </AnimateOnScroll>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {benefits.map((benefit, i) => (
            <AnimateOnScroll key={benefit.title} delay={i * 0.1}>
              <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 hover:border-gold/30 transition-all duration-300">
                <benefit.icon
                  size={32}
                  className="text-gold mx-auto mb-4"
                />
                <h3 className="text-white font-bold font-[family-name:var(--font-heading)] text-lg mb-2">
                  {benefit.title}
                </h3>
                <p className="text-white/60 text-sm">{benefit.description}</p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        <AnimateOnScroll delay={0.4}>
          <Link
            href="/patrocinadores"
            className="inline-flex items-center gap-2 px-10 py-4 rounded-full bg-gradient-to-r from-gold to-gold-soft text-dark font-bold text-base hover:shadow-xl hover:shadow-gold/30 hover:-translate-y-1 transition-all duration-300"
          >
            Quiero Ser Patrocinador
          </Link>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
