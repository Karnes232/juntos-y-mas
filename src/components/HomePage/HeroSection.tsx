"use client";

import Image from "next/image";
import Link from "next/link";
import { Play, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://picsum.photos/1920/1080?random=0.hero"
          alt="Juntos y Más"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/80 via-purple-deep/60 to-dark" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark/50 to-transparent" />
      </div>

      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-accent/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-gold/10 rounded-full blur-[100px] animate-pulse" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-block px-4 py-2 rounded-full border border-gold/30 bg-gold/10 text-gold text-sm font-semibold tracking-wider uppercase mb-6">
            Desde Punta Cana
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl sm:text-6xl lg:text-8xl font-black font-[family-name:var(--font-heading)] text-white leading-[0.9] mb-6"
        >
          Juntos
          <span className="block gradient-text">y Más</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg sm:text-xl text-silver/80 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Conversaciones auténticas que inspiran, entretienen y conectan. Un
          programa que celebra la cultura, la comunidad y la energía del Caribe.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/episodios"
            className="group flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-gold to-gold-soft text-dark font-bold text-base hover:shadow-xl hover:shadow-gold/30 hover:-translate-y-1 transition-all duration-300"
          >
            <Play size={18} fill="currentColor" />
            Ver Episodios
          </Link>
          <Link
            href="/sobre-el-programa"
            className="px-8 py-4 rounded-full border-2 border-white/20 text-white font-semibold text-base hover:border-gold/50 hover:text-gold hover:-translate-y-1 transition-all duration-300"
          >
            Sobre el Programa
          </Link>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <ChevronDown size={28} className="text-gold/50 animate-bounce" />
      </motion.div>
    </section>
  );
}
