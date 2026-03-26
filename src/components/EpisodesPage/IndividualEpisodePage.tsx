"use client";

import Link from "next/link";
import {
  Calendar,
  Clock,
  User,
  Share2,
  ArrowLeft,
  Users,
  Hash,
} from "lucide-react";
import YouTubeEmbed from "@/components/ui/YouTubeEmbed";
import EpisodeCard from "@/components/ui/EpisodeCard";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

const relatedEpisodes = [
  {
    title: "Emprendimiento Digital en el Caribe",
    guest: "Carlos Mendoza",
    description: "Exploramos las oportunidades del emprendimiento digital.",
    thumbnail: "https://picsum.photos/800/450?random=0.rel1",
    slug: "emprendimiento-digital-caribe",
    episodeNumber: 23,
    duration: "48 min",
  },
  {
    title: "Arte y Cultura Dominicana",
    guest: "Lucía Fernández",
    description: "Las expresiones artísticas de la identidad dominicana.",
    thumbnail: "https://picsum.photos/800/450?random=0.rel2",
    slug: "arte-cultura-dominicana",
    episodeNumber: 22,
    duration: "55 min",
  },
  {
    title: "Gastronomía que Cuenta Historias",
    guest: "Chef Roberto Santos",
    description: "La cocina dominicana como vehículo cultural.",
    thumbnail: "https://picsum.photos/800/450?random=0.rel3",
    slug: "gastronomia-historias",
    episodeNumber: 21,
    duration: "42 min",
  },
];

export default function IndividualEpisodePage({ slug }: { slug: string }) {
  const title = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return (
    <div className="pt-28 pb-20">
      <div className="mx-auto max-w-7xl container-padding">
        <AnimateOnScroll>
          <Link
            href="/episodios"
            className="inline-flex items-center gap-2 text-gold hover:text-gold-soft transition-colors mb-8"
          >
            <ArrowLeft size={16} />
            Volver a Episodios
          </Link>
        </AnimateOnScroll>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <AnimateOnScroll>
              <YouTubeEmbed videoId="ocGJWc2F1Yk" title={title} />
            </AnimateOnScroll>

            <AnimateOnScroll delay={0.2}>
              <div className="mt-8">
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <span className="px-3 py-1 rounded-full bg-purple-accent/30 text-purple-glow text-xs font-semibold">
                    EP. 24
                  </span>
                  <span className="flex items-center gap-1 text-silver/60 text-sm">
                    <Calendar size={14} /> 15 Mar 2026
                  </span>
                  <span className="flex items-center gap-1 text-silver/60 text-sm">
                    <Clock size={14} /> 52 min
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-heading)] text-white mb-4">
                  {title}
                </h1>

                <div className="flex items-center gap-3 mb-6 pb-6 border-b border-dark-border">
                  <User size={18} className="text-gold" />
                  <span className="text-gold font-medium text-lg">
                    Con María Elena Rodríguez
                  </span>
                </div>

                <div className="prose prose-invert max-w-none">
                  <p className="text-silver/80 leading-relaxed mb-4">
                    En este episodio especial, nos sentamos con María Elena
                    Rodríguez, una de las voces más influyentes en el sector
                    turístico de Punta Cana. La conversación abarca temas
                    fundamentales sobre el futuro de la industria, la importancia
                    de la sostenibilidad y cómo la comunidad local puede
                    beneficiarse del crecimiento turístico.
                  </p>
                  <p className="text-silver/80 leading-relaxed mb-4">
                    María Elena comparte su visión sobre las oportunidades que
                    están surgiendo, las innovaciones en hospitalidad y por qué
                    Punta Cana sigue siendo un destino líder a nivel mundial.
                  </p>

                  <h3 className="text-white font-bold font-[family-name:var(--font-heading)] text-xl mt-8 mb-4">
                    Puntos Clave
                  </h3>
                  <ul className="space-y-2 text-silver/80">
                    <li className="flex gap-2">
                      <span className="text-gold mt-1">•</span>
                      El turismo sostenible como motor de crecimiento económico
                    </li>
                    <li className="flex gap-2">
                      <span className="text-gold mt-1">•</span>
                      Innovaciones en experiencias turísticas post-pandemia
                    </li>
                    <li className="flex gap-2">
                      <span className="text-gold mt-1">•</span>
                      El papel de la comunidad local en la industria turística
                    </li>
                    <li className="flex gap-2">
                      <span className="text-gold mt-1">•</span>
                      Oportunidades para emprendedores en el sector
                    </li>
                    <li className="flex gap-2">
                      <span className="text-gold mt-1">•</span>
                      Visión para los próximos 10 años de Punta Cana
                    </li>
                  </ul>
                </div>
              </div>
            </AnimateOnScroll>
          </div>

          <div className="lg:col-span-1">
            <AnimateOnScroll delay={0.3}>
              <div className="sticky top-28 space-y-8">
                <div className="p-6 rounded-2xl bg-dark-card border border-dark-border">
                  <h3 className="text-white font-bold font-[family-name:var(--font-heading)] text-lg mb-4">
                    Compartir Episodio
                  </h3>
                  <div className="flex gap-3">
                    {[
                      { icon: Users, label: "Facebook" },
                      { icon: Hash, label: "X / Twitter" },
                      { icon: Share2, label: "Compartir" },
                    ].map((social) => (
                      <button
                        key={social.label}
                        className="w-10 h-10 rounded-full bg-dark-surface border border-dark-border flex items-center justify-center text-silver hover:text-gold hover:border-gold/50 transition-all duration-300"
                        aria-label={social.label}
                      >
                        <social.icon size={16} />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-dark-card border border-dark-border">
                  <h3 className="text-white font-bold font-[family-name:var(--font-heading)] text-lg mb-4">
                    Sobre el Invitado
                  </h3>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-full bg-purple-accent/30 flex items-center justify-center">
                      <User size={20} className="text-purple-glow" />
                    </div>
                    <div>
                      <p className="text-white font-semibold">
                        María Elena Rodríguez
                      </p>
                      <p className="text-silver/60 text-sm">
                        Empresaria & Líder en Turismo
                      </p>
                    </div>
                  </div>
                  <p className="text-silver/60 text-sm leading-relaxed">
                    Con más de 20 años de experiencia en el sector turístico,
                    María Elena es una referente en la industria hotelera de
                    Punta Cana.
                  </p>
                </div>

                <div className="p-6 rounded-2xl gradient-purple border border-purple-accent/30">
                  <h3 className="text-white font-bold font-[family-name:var(--font-heading)] text-lg mb-2">
                    ¿Quieres ser invitado?
                  </h3>
                  <p className="text-white/70 text-sm mb-4">
                    Comparte tu historia en nuestro programa.
                  </p>
                  <Link
                    href="/ser-invitado"
                    className="block text-center py-2.5 px-6 rounded-full bg-gradient-to-r from-gold to-gold-soft text-dark font-bold text-sm hover:shadow-lg hover:shadow-gold/30 transition-all duration-300"
                  >
                    Aplicar Ahora
                  </Link>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>

        <section className="mt-20">
          <h2 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-white mb-8">
            Episodios Relacionados
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedEpisodes.map((ep, i) => (
              <EpisodeCard key={ep.slug} {...ep} index={i} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
