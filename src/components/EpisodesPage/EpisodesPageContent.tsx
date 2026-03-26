"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import EpisodeCard from "@/components/ui/EpisodeCard";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

const allEpisodes = [
  {
    title: "El Futuro del Turismo en Punta Cana",
    guest: "María Elena Rodríguez",
    description: "Una conversación profunda sobre el crecimiento turístico, la sostenibilidad y las oportunidades.",
    thumbnail: "https://picsum.photos/800/450?random=0.epp1",
    slug: "futuro-turismo-punta-cana",
    episodeNumber: 24,
    duration: "52 min",
  },
  {
    title: "Emprendimiento Digital en el Caribe",
    guest: "Carlos Mendoza",
    description: "Exploramos las oportunidades del emprendimiento digital y cómo la tecnología está transformando los negocios.",
    thumbnail: "https://picsum.photos/800/450?random=0.epp2",
    slug: "emprendimiento-digital-caribe",
    episodeNumber: 23,
    duration: "48 min",
  },
  {
    title: "Arte y Cultura Dominicana",
    guest: "Lucía Fernández",
    description: "Un recorrido por las expresiones artísticas que definen la identidad cultural dominicana.",
    thumbnail: "https://picsum.photos/800/450?random=0.epp3",
    slug: "arte-cultura-dominicana",
    episodeNumber: 22,
    duration: "55 min",
  },
  {
    title: "Gastronomía que Cuenta Historias",
    guest: "Chef Roberto Santos",
    description: "La cocina dominicana como vehículo cultural: tradiciones, innovación y sabores.",
    thumbnail: "https://picsum.photos/800/450?random=0.epp4",
    slug: "gastronomia-historias",
    episodeNumber: 21,
    duration: "42 min",
  },
  {
    title: "Música que Mueve al Mundo",
    guest: "DJ Alejandro Cruz",
    description: "Desde el merengue hasta los ritmos urbanos, el impacto global de la música dominicana.",
    thumbnail: "https://picsum.photos/800/450?random=0.epp5",
    slug: "musica-mueve-mundo",
    episodeNumber: 20,
    duration: "50 min",
  },
  {
    title: "Educación y Transformación Social",
    guest: "Dra. Ana Martínez",
    description: "Cómo la educación está cambiando vidas y comunidades en Punta Cana y más allá.",
    thumbnail: "https://picsum.photos/800/450?random=0.epp6",
    slug: "educacion-transformacion",
    episodeNumber: 19,
    duration: "47 min",
  },
  {
    title: "Deporte y Comunidad",
    guest: "Miguel Ángel Torres",
    description: "El poder del deporte para unir comunidades y crear oportunidades.",
    thumbnail: "https://picsum.photos/800/450?random=0.epp7",
    slug: "deporte-comunidad",
    episodeNumber: 18,
    duration: "38 min",
  },
  {
    title: "Moda Caribeña con Raíces",
    guest: "Isabella Reyes",
    description: "La moda dominicana y su creciente presencia en las pasarelas internacionales.",
    thumbnail: "https://picsum.photos/800/450?random=0.epp8",
    slug: "moda-caribena-raices",
    episodeNumber: 17,
    duration: "44 min",
  },
  {
    title: "Medio Ambiente y Conciencia",
    guest: "Dr. Andrés Peña",
    description: "Los retos ambientales del Caribe y las iniciativas que están marcando la diferencia.",
    thumbnail: "https://picsum.photos/800/450?random=0.epp9",
    slug: "medio-ambiente-conciencia",
    episodeNumber: 16,
    duration: "51 min",
  },
];

export default function EpisodesPageContent() {
  const [searchTerm, setSearchTerm] = useState("");

  const filtered = allEpisodes.filter(
    (ep) =>
      ep.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ep.guest.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="pt-28 pb-20">
      <div className="mx-auto max-w-7xl container-padding">
        <SectionHeading
          accent="Todos los episodios"
          title="Explora nuestro contenido"
          subtitle="Busca entre todos los episodios y encuentra las conversaciones que más te interesan."
        />

        <AnimateOnScroll>
          <div className="max-w-md mx-auto mb-12">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-silver/40"
              />
              <input
                type="text"
                placeholder="Buscar episodios o invitados..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-6 py-3.5 rounded-full bg-dark-card border border-dark-border text-white placeholder:text-silver/40 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/30 transition-all duration-300"
              />
            </div>
          </div>
        </AnimateOnScroll>

        {filtered.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((episode, i) => (
              <EpisodeCard
                key={episode.slug}
                {...episode}
                index={i}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-silver/60 text-lg">
              No se encontraron episodios para &ldquo;{searchTerm}&rdquo;
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
