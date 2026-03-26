"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import EpisodeCard from "@/components/ui/EpisodeCard";

const episodes = [
  {
    title: "Emprendimiento Digital en el Caribe",
    guest: "Carlos Mendoza",
    description:
      "Exploramos las oportunidades del emprendimiento digital y cómo la tecnología está transformando los negocios en la región caribeña.",
    thumbnail: `https://picsum.photos/800/450?random=0.ep1`,
    slug: "emprendimiento-digital-caribe",
    episodeNumber: 23,
    duration: "48 min",
  },
  {
    title: "Arte y Cultura Dominicana",
    guest: "Lucía Fernández",
    description:
      "Un recorrido por las expresiones artísticas que definen la identidad cultural dominicana y su impacto en el mundo.",
    thumbnail: `https://picsum.photos/800/450?random=0.ep2`,
    slug: "arte-cultura-dominicana",
    episodeNumber: 22,
    duration: "55 min",
  },
  {
    title: "Gastronomía que Cuenta Historias",
    guest: "Chef Roberto Santos",
    description:
      "La cocina dominicana como vehículo cultural: tradiciones, innovación y los sabores que nos conectan con nuestras raíces.",
    thumbnail: `https://picsum.photos/800/450?random=0.ep3`,
    slug: "gastronomia-historias",
    episodeNumber: 21,
    duration: "42 min",
  },
  {
    title: "Música que Mueve al Mundo",
    guest: "DJ Alejandro Cruz",
    description:
      "Desde el merengue hasta los ritmos urbanos, una mirada al impacto global de la música dominicana.",
    thumbnail: `https://picsum.photos/800/450?random=0.ep4`,
    slug: "musica-mueve-mundo",
    episodeNumber: 20,
    duration: "50 min",
  },
  {
    title: "Educación y Transformación Social",
    guest: "Dra. Ana Martínez",
    description:
      "Cómo la educación está cambiando vidas y comunidades en Punta Cana y más allá.",
    thumbnail: `https://picsum.photos/800/450?random=0.ep5`,
    slug: "educacion-transformacion",
    episodeNumber: 19,
    duration: "47 min",
  },
  {
    title: "Deporte y Comunidad",
    guest: "Miguel Ángel Torres",
    description:
      "El poder del deporte para unir comunidades y crear oportunidades para los jóvenes dominicanos.",
    thumbnail: `https://picsum.photos/800/450?random=0.ep6`,
    slug: "deporte-comunidad",
    episodeNumber: 18,
    duration: "38 min",
  },
];

export default function LatestEpisodes() {
  return (
    <section className="py-32 bg-dark-surface">
      <div className="mx-auto max-w-7xl container-padding">
        <SectionHeading
          accent="Últimos episodios"
          title="No te pierdas ninguno"
          subtitle="Cada episodio es una nueva oportunidad de aprender, crecer y conectar con historias inspiradoras."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {episodes.map((episode, i) => (
            <EpisodeCard key={episode.slug} {...episode} index={i} />
          ))}
        </div>

        <div className="text-center mt-16">
          <Link
            href="/episodios"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border-2 border-gold/30 text-gold font-semibold hover:bg-gold/10 hover:border-gold/50 hover:-translate-y-0.5 transition-all duration-300"
          >
            Ver Todos los Episodios
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
