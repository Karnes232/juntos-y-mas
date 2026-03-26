"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "Inicio", href: "/" },
  { label: "Episodios", href: "/episodios" },
  { label: "Blog", href: "/blog" },
  { label: "Invitados", href: "/invitados" },
  { label: "Sobre el Programa", href: "/sobre-el-programa" },
  { label: "Contacto", href: "/contacto" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "glass-effect shadow-lg shadow-purple-deep/20"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl container-padding">
          <div className="flex h-20 items-center justify-between">
            <Link href="/" className="flex items-center gap-3 group">
              <Image
                src="/images/logo.jpg"
                alt="Juntos y Más"
                width={50}
                height={50}
                className="rounded-full border-2 border-gold/50 group-hover:border-gold transition-colors duration-300"
              />
              <div className="hidden sm:block">
                <span className="text-lg font-bold font-[family-name:var(--font-heading)] text-white">
                  Juntos y Más
                </span>
                <span className="block text-xs text-gold font-medium tracking-wider uppercase">
                  Desde Punta Cana
                </span>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="relative px-4 py-2 text-sm font-medium text-silver hover:text-white transition-colors duration-300 group"
                >
                  {item.label}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-gold to-gold-soft group-hover:w-3/4 transition-all duration-300" />
                </Link>
              ))}
              <Link
                href="/ser-invitado"
                className="ml-4 px-6 py-2.5 rounded-full bg-gradient-to-r from-gold to-gold-soft text-dark font-semibold text-sm hover:shadow-lg hover:shadow-gold/30 hover:-translate-y-0.5 transition-all duration-300"
              >
                Ser Invitado
              </Link>
            </nav>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-white hover:text-gold transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-black/60"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <div className="absolute right-0 top-0 bottom-0 w-80 max-w-[85vw] bg-dark-surface border-l border-dark-border flex flex-col pt-24 px-6">
              <nav className="flex flex-col gap-2">
                {navItems.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block py-3 px-4 text-lg font-medium text-silver hover:text-white hover:bg-purple-deep/30 rounded-lg transition-all duration-200"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navItems.length * 0.05 }}
                  className="mt-4"
                >
                  <Link
                    href="/ser-invitado"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-center py-3 px-6 rounded-full bg-gradient-to-r from-gold to-gold-soft text-dark font-semibold text-base"
                  >
                    Ser Invitado
                  </Link>
                </motion.div>
              </nav>

              <div className="mt-auto pb-8">
                <div className="flex items-center gap-3 mb-4">
                  <Image
                    src="/images/logo.jpg"
                    alt="Juntos y Más"
                    width={40}
                    height={40}
                    className="rounded-full"
                  />
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Juntos y Más
                    </p>
                    <p className="text-xs text-gold">Desde Punta Cana</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
