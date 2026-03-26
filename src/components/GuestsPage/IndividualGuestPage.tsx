"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  AtSign,
  Hash,
  Users,
  Video,
  Briefcase,
} from "lucide-react";
import EpisodeCard from "@/components/ui/EpisodeCard";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import type { GuestRecord } from "./guestsData";

const socialConfig = [
  { key: "instagram" as const, label: "Instagram", Icon: AtSign },
  { key: "twitter" as const, label: "X / Twitter", Icon: Hash },
  { key: "facebook" as const, label: "Facebook", Icon: Users },
  { key: "youtube" as const, label: "YouTube", Icon: Video },
  { key: "linkedin" as const, label: "LinkedIn", Icon: Briefcase },
] as const;

export default function IndividualGuestPage({ guest }: { guest: GuestRecord }) {
  return (
    <div className="pt-28 pb-20">
      <div className="mx-auto max-w-7xl container-padding">
        <AnimateOnScroll>
          <Link
            href="/invitados"
            className="inline-flex items-center gap-2 text-gold hover:text-gold-soft transition-colors mb-10"
          >
            <ArrowLeft size={16} />
            Volver a invitados
          </Link>
        </AnimateOnScroll>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <AnimateOnScroll direction="right">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-gold/40 via-purple-accent/30 to-purple-deep/50 blur-xl opacity-60" />
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-dark-border bg-dark-card shadow-2xl shadow-purple-deep/20">
                  <Image
                    src={guest.photo}
                    alt={guest.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-transparent" />
                </div>
              </div>
            </AnimateOnScroll>
          </div>

          <div className="lg:col-span-7">
            <AnimateOnScroll delay={0.1}>
              <p className="text-gold text-sm font-semibold tracking-widest uppercase mb-3">
                Invitado en Juntos y Más
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-heading)] text-white mb-4 leading-tight">
                {guest.name}
              </h1>
              <p className="text-xl text-silver/80 font-medium mb-8 border-l-4 border-gold/60 pl-4">
                {guest.role}
              </p>
            </AnimateOnScroll>

            <AnimateOnScroll delay={0.2}>
              <div className="prose prose-invert max-w-none mb-10">
                {guest.bio.map((paragraph, i) => (
                  <p
                    key={i}
                    className="text-silver/80 leading-relaxed mb-4 last:mb-0"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll delay={0.25}>
              <h2 className="text-sm font-semibold tracking-widest uppercase text-gold mb-4">
                Redes sociales
              </h2>
              <div className="flex flex-wrap gap-3">
                {socialConfig.map(({ key, label, Icon }) => {
                  const href = guest.social[key];
                  if (!href) return null;
                  return (
                    <a
                      key={key}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-dark-border bg-dark-card px-4 py-2.5 text-sm text-silver hover:border-purple-accent/50 hover:text-white hover:bg-dark-surface transition-all duration-300"
                    >
                      <Icon size={18} className="text-gold-soft shrink-0" />
                      {label}
                    </a>
                  );
                })}
              </div>
            </AnimateOnScroll>
          </div>
        </div>

        <AnimateOnScroll delay={0.15} className="mt-20">
          <div className="mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold font-[family-name:var(--font-heading)] text-white mb-2">
              Episodios con {guest.name.split(" ")[0]}
            </h2>
            <p className="text-silver/60 max-w-2xl">
              Revive las conversaciones en las que participó en nuestro programa
              desde Punta Cana.
            </p>
            <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-gold to-gold-soft" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {guest.episodes.map((episode, i) => (
              <EpisodeCard
                key={`${episode.slug}-${i}`}
                title={episode.title}
                guest={episode.guest}
                description={episode.description}
                thumbnail={episode.thumbnail}
                slug={episode.slug}
                episodeNumber={episode.episodeNumber}
                duration={episode.duration}
                index={i}
              />
            ))}
          </div>
        </AnimateOnScroll>
      </div>
    </div>
  );
}
