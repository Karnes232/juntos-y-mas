"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

interface GuestCardProps {
  name: string;
  role: string;
  photo: string;
  slug: string;
  index?: number;
}

export default function GuestCard({
  name,
  role,
  photo,
  slug,
  index = 0,
}: GuestCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link
        href={`/invitados/${slug}`}
        className="group block text-center"
      >
        <div className="relative w-44 h-44 mx-auto mb-4 rounded-full overflow-hidden border-3 border-dark-border group-hover:border-gold/50 transition-all duration-500">
          <Image
            src={photo}
            alt={name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-purple-deep/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        <h3 className="text-white font-bold font-[family-name:var(--font-heading)] text-lg group-hover:text-gold transition-colors duration-300">
          {name}
        </h3>
        <p className="text-silver/60 text-sm mt-1">{role}</p>
      </Link>
    </motion.div>
  );
}
