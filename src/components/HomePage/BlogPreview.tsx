"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import BlogCard from "@/components/ui/BlogCard";

const posts = [
  {
    title: "5 Razones para Visitar Punta Cana en 2026",
    excerpt:
      "Descubre por qué Punta Cana sigue siendo el destino favorito del Caribe y qué novedades trae este año para los viajeros.",
    thumbnail: `https://picsum.photos/800/500?random=0.blog1`,
    slug: "razones-visitar-punta-cana-2026",
    category: "Turismo",
    date: "12 Mar 2026",
  },
  {
    title: "La Evolución de los Medios Digitales en RD",
    excerpt:
      "Un análisis del crecimiento de los medios digitales y el impacto de los creadores de contenido en República Dominicana.",
    thumbnail: `https://picsum.photos/800/500?random=0.blog2`,
    slug: "evolucion-medios-digitales-rd",
    category: "Tecnología",
    date: "8 Mar 2026",
  },
  {
    title: "Detrás de Cámaras: Cómo Producimos el Show",
    excerpt:
      "Un vistazo exclusivo al proceso creativo y la producción de cada episodio de Juntos y Más.",
    thumbnail: `https://picsum.photos/800/500?random=0.blog3`,
    slug: "detras-camaras-produccion",
    category: "Behind the Scenes",
    date: "1 Mar 2026",
  },
];

export default function BlogPreview() {
  return (
    <section className="py-32 bg-dark-surface">
      <div className="mx-auto max-w-7xl container-padding">
        <SectionHeading
          accent="Blog"
          title="Historias y reflexiones"
          subtitle="Artículos, entrevistas escritas y contenido exclusivo que complementa nuestro programa."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <BlogCard key={post.slug} {...post} index={i} />
          ))}
        </div>

        <div className="text-center mt-16">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border-2 border-gold/30 text-gold font-semibold hover:bg-gold/10 hover:border-gold/50 hover:-translate-y-0.5 transition-all duration-300"
          >
            Ver Todos los Artículos
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
