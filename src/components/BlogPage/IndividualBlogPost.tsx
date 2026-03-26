"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, Mail } from "lucide-react";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import BlogCard from "@/components/ui/BlogCard";
import type { BlogPost } from "@/data/blogPosts";

type RelatedCard = Pick<
  BlogPost,
  "title" | "excerpt" | "thumbnail" | "slug" | "category" | "date"
>;

export default function IndividualBlogPost({
  post,
  relatedPosts,
}: {
  post: BlogPost;
  relatedPosts: RelatedCard[];
}) {
  return (
    <div className="pt-28 pb-20">
      <div className="mx-auto max-w-7xl container-padding">
        <AnimateOnScroll>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-gold hover:text-gold-soft transition-colors mb-10"
          >
            <ArrowLeft size={16} />
            Volver al blog
          </Link>
        </AnimateOnScroll>

        <div className="grid lg:grid-cols-3 gap-12 lg:gap-14">
          <article className="lg:col-span-2">
            <AnimateOnScroll>
              <header className="mb-10">
                <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-dark-border mb-8 shadow-2xl shadow-purple-deep/20">
                  <Image
                    src={post.thumbnail}
                    alt={post.title}
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent opacity-70" />
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center gap-3">
                    <span className="px-3 py-1 rounded-full bg-gold text-dark text-xs font-bold">
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1.5 text-silver text-sm">
                      <Calendar size={14} className="text-gold" />
                      {post.date}
                    </span>
                  </div>
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold font-[family-name:var(--font-heading)] text-white leading-tight">
                  {post.title}
                </h1>
                <p className="mt-4 text-lg text-silver/70 leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="mt-6 h-1 w-24 rounded-full gradient-gold" />
              </header>
            </AnimateOnScroll>

            <div className="max-w-none space-y-8">
              {post.sections.map((section, i) => {
                if (section.type === "paragraph") {
                  return (
                    <AnimateOnScroll key={i} delay={(i % 4) * 0.08}>
                      <p className="text-silver/85 text-base sm:text-lg leading-relaxed">
                        {section.text}
                      </p>
                    </AnimateOnScroll>
                  );
                }
                if (section.type === "heading") {
                  return (
                    <AnimateOnScroll key={i} delay={0.1}>
                      <h2 className="text-xl sm:text-2xl font-bold font-[family-name:var(--font-heading)] text-white pt-2 border-b border-dark-border pb-3">
                        {section.text}
                      </h2>
                    </AnimateOnScroll>
                  );
                }
                return (
                  <AnimateOnScroll key={i} delay={0.12}>
                    <blockquote className="relative pl-6 py-2 my-2 border-l-4 border-gold rounded-r-lg bg-dark-surface/80 glass-effect">
                      <p className="font-[family-name:var(--font-accent)] text-2xl sm:text-3xl text-gold-soft leading-snug pr-4">
                        {section.text}
                      </p>
                    </blockquote>
                  </AnimateOnScroll>
                );
              })}
            </div>
          </article>

          <aside className="space-y-10">
            <AnimateOnScroll direction="right" delay={0.15}>
              <div className="rounded-2xl border border-dark-border bg-dark-card p-6 glass-effect">
                <h3 className="text-lg font-bold font-[family-name:var(--font-heading)] text-white mb-2">
                  <span className="gradient-text">Newsletter</span>
                </h3>
                <p className="text-silver/60 text-sm mb-5 leading-relaxed">
                  Recibe novedades del programa, invitados próximos y artículos
                  exclusivos en tu correo.
                </p>
                <form
                  className="space-y-3"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <label htmlFor="blog-newsletter-email" className="sr-only">
                    Correo electrónico
                  </label>
                  <div className="relative">
                    <Mail
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-silver/40"
                    />
                    <input
                      id="blog-newsletter-email"
                      type="email"
                      placeholder="tu@correo.com"
                      className="w-full rounded-xl bg-dark-surface border border-dark-border pl-11 pr-4 py-3 text-sm text-white placeholder:text-silver/35 focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold/50 transition-colors"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-xl py-3 text-sm font-semibold text-dark bg-gradient-to-r from-gold to-gold-soft hover:opacity-95 transition-opacity shadow-lg shadow-gold/15"
                  >
                    Suscribirme
                  </button>
                </form>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll direction="right" delay={0.22}>
              <div>
                <h3 className="text-lg font-bold font-[family-name:var(--font-heading)] text-white mb-6 flex items-center gap-2">
                  <span className="h-px flex-1 bg-dark-border max-w-12" />
                  Artículos relacionados
                </h3>
                <div className="space-y-8">
                  {relatedPosts.map((related, index) => (
                    <BlogCard
                      key={related.slug}
                      title={related.title}
                      excerpt={related.excerpt}
                      thumbnail={related.thumbnail}
                      slug={related.slug}
                      category={related.category}
                      date={related.date}
                      index={index}
                    />
                  ))}
                </div>
              </div>
            </AnimateOnScroll>
          </aside>
        </div>
      </div>
    </div>
  );
}
