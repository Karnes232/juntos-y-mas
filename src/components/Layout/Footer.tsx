import Link from "next/link";
import Image from "next/image";
import {
  PlayCircle,
  Share2,
  Users,
  Hash,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

const socialLinks = [
  { icon: PlayCircle, href: "https://youtube.com", label: "YouTube" },
  { icon: Share2, href: "https://instagram.com", label: "Instagram" },
  { icon: Users, href: "https://facebook.com", label: "Facebook" },
  { icon: Hash, href: "https://twitter.com", label: "X / Twitter" },
];

const quickLinks = [
  { label: "Episodios", href: "/episodios" },
  { label: "Blog", href: "/blog" },
  { label: "Invitados", href: "/invitados" },
  { label: "Sobre el Programa", href: "/sobre-el-programa" },
];

const legalLinks = [
  { label: "Política de Privacidad", href: "/politica-de-privacidad" },
  { label: "Términos de Servicio", href: "/terminos-de-servicio" },
];

export default function Footer() {
  return (
    <footer className="relative bg-dark border-t border-dark-border">
      <div className="absolute inset-0 bg-gradient-to-t from-purple-deep/10 to-transparent pointer-events-none" />

      <div className="relative mx-auto max-w-7xl container-padding pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-14 mb-16">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <Image
                src="/images/logo.jpg"
                alt="Juntos y Más"
                width={50}
                height={50}
                className="rounded-full border-2 border-gold/30"
              />
              <div>
                <span className="text-lg font-bold font-[family-name:var(--font-heading)] text-white">
                  Juntos y Más
                </span>
                <span className="block text-xs text-gold tracking-wider uppercase">
                  Desde Punta Cana
                </span>
              </div>
            </Link>
            <p className="text-silver/70 text-sm leading-relaxed mb-6">
              Un programa de entrevistas que celebra las conversaciones
              auténticas, la cultura y la energía de Punta Cana.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-dark-surface border border-dark-border flex items-center justify-center text-silver hover:text-gold hover:border-gold/50 transition-all duration-300"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold font-[family-name:var(--font-heading)] text-white uppercase tracking-wider mb-4">
              Enlaces Rápidos
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-silver/70 hover:text-gold text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold font-[family-name:var(--font-heading)] text-white uppercase tracking-wider mb-4">
              Participa
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/ser-invitado"
                  className="text-silver/70 hover:text-gold text-sm transition-colors duration-200"
                >
                  Ser Invitado
                </Link>
              </li>
              <li>
                <Link
                  href="/patrocinadores"
                  className="text-silver/70 hover:text-gold text-sm transition-colors duration-200"
                >
                  Patrocinadores
                </Link>
              </li>
              <li>
                <Link
                  href="/contacto"
                  className="text-silver/70 hover:text-gold text-sm transition-colors duration-200"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold font-[family-name:var(--font-heading)] text-white uppercase tracking-wider mb-4">
              Contacto
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-silver/70 text-sm">
                <MapPin size={16} className="text-gold shrink-0" />
                Punta Cana, República Dominicana
              </li>
              <li>
                <a
                  href="mailto:info@juntosymas.com"
                  className="flex items-center gap-2 text-silver/70 hover:text-gold text-sm transition-colors duration-200"
                >
                  <Mail size={16} className="text-gold shrink-0" />
                  info@juntosymas.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+18091234567"
                  className="flex items-center gap-2 text-silver/70 hover:text-gold text-sm transition-colors duration-200"
                >
                  <Phone size={16} className="text-gold shrink-0" />
                  +1 (809) 123-4567
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-dark-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-silver/50 text-xs">
            &copy; {new Date().getFullYear()} Juntos y Más. Todos los derechos
            reservados.
          </p>
          <div className="flex gap-6">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-silver/50 hover:text-silver text-xs transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
