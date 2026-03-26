"use client";

import { useMemo, useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import BlogCard from "@/components/ui/BlogCard";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import { blogPosts } from "@/data/blogPosts";

const CATEGORIES = [
  "Todos",
  "Turismo",
  "Cultura",
  "Tecnología",
  "Behind the Scenes",
  "Comunidad",
] as const;

export default function BlogPageContent() {
  const [active, setActive] = useState<(typeof CATEGORIES)[number]>("Todos");

  const filtered = useMemo(() => {
    if (active === "Todos") return blogPosts;
    return blogPosts.filter((p) => p.category === active);
  }, [active]);

  return (
    <div className="pt-28 pb-20">
      <div className="mx-auto max-w-7xl container-padding">
        <SectionHeading
          accent="Desde Punta Cana"
          title="Blog Juntos y Más"
          subtitle="Historias, cultura, turismo y lo que ocurre detrás de cámaras. Todo el pulso del programa en artículos para leer cuando quieras."
        />

        <AnimateOnScroll>
          <div
            className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-14"
            role="tablist"
            aria-label="Filtrar por categoría"
          >
            {CATEGORIES.map((cat) => {
              const isOn = active === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isOn}
                  onClick={() => setActive(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${
                    isOn
                      ? "bg-gradient-to-r from-purple-deep to-purple-accent text-white border-transparent shadow-lg shadow-purple-accent/25"
                      : "bg-dark-surface text-silver/80 border-dark-border hover:border-gold/40 hover:text-gold"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </AnimateOnScroll>

        {filtered.length === 0 ? (
          <AnimateOnScroll>
            <p className="text-center text-silver/60 py-16">
              No hay artículos en esta categoría por ahora. Prueba con otra
              pestaña.
            </p>
          </AnimateOnScroll>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((post, index) => (
              <BlogCard
                key={post.slug}
                title={post.title}
                excerpt={post.excerpt}
                thumbnail={post.thumbnail}
                slug={post.slug}
                category={post.category}
                date={post.date}
                index={index}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
