"use client";

import { Mail, Send } from "lucide-react";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

export default function NewsletterCTA() {
  return (
    <section className="py-32 bg-dark">
      <div className="mx-auto max-w-3xl container-padding text-center">
        <AnimateOnScroll>
          <div className="relative p-10 sm:p-16 rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-dark-surface to-dark-card border border-dark-border rounded-3xl" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-purple-accent/20 rounded-full blur-[80px]" />

            <div className="relative z-10">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold to-gold-soft flex items-center justify-center mx-auto mb-6">
                <Mail size={28} className="text-dark" />
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-heading)] text-white mb-4">
                No te pierdas nada
              </h2>
              <p className="text-silver/70 text-lg max-w-lg mx-auto mb-8">
                Suscríbete para recibir notificaciones de nuevos episodios,
                artículos exclusivos y novedades del programa.
              </p>

              <form
                onSubmit={(e) => e.preventDefault()}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <input
                  type="email"
                  placeholder="Tu correo electrónico"
                  className="flex-1 px-6 py-3.5 rounded-full bg-dark border border-dark-border text-white placeholder:text-silver/40 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/30 transition-all duration-300"
                />
                <button
                  type="submit"
                  className="px-8 py-3.5 rounded-full bg-gradient-to-r from-gold to-gold-soft text-dark font-bold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-gold/30 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <Send size={16} />
                  Suscribirse
                </button>
              </form>

              <p className="text-silver/40 text-xs mt-4">
                Sin spam. Cancela cuando quieras.
              </p>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
