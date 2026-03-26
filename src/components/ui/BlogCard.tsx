"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface BlogCardProps {
  title: string;
  excerpt: string;
  thumbnail: string;
  slug: string;
  category: string;
  date: string;
  index?: number;
}

export default function BlogCard({
  title,
  excerpt,
  thumbnail,
  slug,
  category,
  date,
  index = 0,
}: BlogCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link
        href={`/blog/${slug}`}
        className="group block bg-dark-card border border-dark-border rounded-2xl overflow-hidden hover:border-gold/30 transition-all duration-500 hover:shadow-xl hover:shadow-gold/10 hover:-translate-y-1"
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={thumbnail}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-card to-transparent opacity-40" />
          <div className="absolute top-3 left-3">
            <span className="px-3 py-1 rounded-full bg-gold/90 text-xs font-semibold text-dark">
              {category}
            </span>
          </div>
        </div>
        <div className="p-5">
          <p className="text-silver/50 text-xs mb-2">{date}</p>
          <h3 className="text-white font-bold font-[family-name:var(--font-heading)] text-lg mb-2 group-hover:text-gold transition-colors duration-300 line-clamp-2">
            {title}
          </h3>
          <p className="text-silver/60 text-sm line-clamp-2 mb-4">{excerpt}</p>
          <span className="inline-flex items-center gap-1 text-gold text-sm font-medium group-hover:gap-2 transition-all duration-300">
            Leer Más <ArrowRight size={14} />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
