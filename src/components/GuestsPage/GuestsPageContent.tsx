"use client";

import Link from "next/link";
import { Sparkles, Mic2 } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GuestCard from "@/components/ui/GuestCard";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import { GUESTS } from "./guestsData";

export default function GuestsPageContent() {
  return (
    <div className="pt-28 pb-20">
      <div className="mx-auto max-w-7xl container-padding">
        <SectionHeading
          accent="Juntos y Más"
          title="Nuestros invitados"
          subtitle="Historias, talento y conversaciones auténticas con quienes están marcando la diferencia en Punta Cana, República Dominicana y el Caribe."
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-8 gap-y-12 mb-24">
          {GUESTS.map((guest, i) => (
            <GuestCard
              key={guest.slug}
              name={guest.name}
              role={guest.role}
              photo={guest.photo}
              slug={guest.slug}
              index={i}
            />
          ))}
        </div>

        <AnimateOnScroll delay={0.15}>
          <section className="relative overflow-hidden rounded-3xl border border-dark-border bg-gradient-to-br from-dark-card via-dark-surface to-purple-deep/30 glass-effect">
            <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-purple-accent/20 blur-3xl" />
            <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-gold/10 blur-3xl" />
            <div className="relative px-6 py-14 sm:px-12 sm:py-16 text-center">
              <span className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold mb-6">
                <Mic2 size={14} className="text-gold-soft" />
                ¿Tienes una historia que contar?
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-[family-name:var(--font-heading)] text-white mb-4">
                Sé parte de <span className="gradient-text">Juntos y Más</span>
              </h2>
              <p className="text-silver/70 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
                Buscamos voces auténticas: emprendedores, artistas, líderes
                comunitarios y profesionales que quieran compartir su trayectoria
                con nuestra audiencia desde Punta Cana.
              </p>
              <Link
                href="/ser-invitado"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-accent to-purple-deep px-8 py-4 text-white font-semibold font-[family-name:var(--font-heading)] shadow-lg shadow-purple-deep/40 hover:from-purple-accent/90 hover:to-purple-deep/90 transition-all duration-300 hover:scale-[1.02] border border-gold/20"
              >
                <Sparkles size={18} className="text-gold-soft" />
                Ser invitado
              </Link>
            </div>
          </section>
        </AnimateOnScroll>
      </div>
    </div>
  );
}
