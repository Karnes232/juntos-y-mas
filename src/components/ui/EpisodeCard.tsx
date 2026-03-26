"use client";

import Image from "next/image";
import Link from "next/link";
import { Play, Clock } from "lucide-react";
import { motion } from "framer-motion";

interface EpisodeCardProps {
  title: string;
  guest: string;
  description: string;
  thumbnail: string;
  slug: string;
  episodeNumber: number;
  duration?: string;
  index?: number;
}

export default function EpisodeCard({
  title,
  guest,
  description,
  thumbnail,
  slug,
  episodeNumber,
  duration = "45 min",
  index = 0,
}: EpisodeCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link
        href={`/episodios/${slug}`}
        className="group block bg-dark-card border border-dark-border rounded-2xl overflow-hidden hover:border-purple-accent/50 transition-all duration-500 hover:shadow-xl hover:shadow-purple-deep/20 hover:-translate-y-1"
      >
        <div className="relative aspect-video overflow-hidden">
          <Image
            src={thumbnail}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent opacity-60" />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-14 h-14 rounded-full bg-gold/90 flex items-center justify-center shadow-lg shadow-gold/30">
              <Play size={24} className="text-dark ml-1" fill="currentColor" />
            </div>
          </div>
          <div className="absolute top-3 left-3">
            <span className="px-3 py-1 rounded-full bg-purple-deep/80 text-xs font-semibold text-white backdrop-blur-sm">
              EP. {episodeNumber}
            </span>
          </div>
          {duration && (
            <div className="absolute bottom-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full bg-dark/70 backdrop-blur-sm text-xs text-silver">
              <Clock size={12} />
              {duration}
            </div>
          )}
        </div>
        <div className="p-5">
          <p className="text-gold text-xs font-semibold tracking-wider uppercase mb-2">
            {guest}
          </p>
          <h3 className="text-white font-bold font-[family-name:var(--font-heading)] text-lg mb-2 group-hover:text-gold-soft transition-colors duration-300 line-clamp-2">
            {title}
          </h3>
          <p className="text-silver/60 text-sm line-clamp-2">{description}</p>
        </div>
      </Link>
    </motion.div>
  );
}
