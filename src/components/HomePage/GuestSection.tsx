"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GuestCard from "@/components/ui/GuestCard";

const guests = [
  {
    name: "María Elena Rodríguez",
    role: "Empresaria & Líder en Turismo",
    photo: `https://picsum.photos/400/400?random=0.guest1`,
    slug: "maria-elena-rodriguez",
  },
  {
    name: "Carlos Mendoza",
    role: "Emprendedor Digital",
    photo: `https://picsum.photos/400/400?random=0.guest2`,
    slug: "carlos-mendoza",
  },
  {
    name: "Lucía Fernández",
    role: "Artista & Curadora",
    photo: `https://picsum.photos/400/400?random=0.guest3`,
    slug: "lucia-fernandez",
  },
  {
    name: "Chef Roberto Santos",
    role: "Chef & Embajador Gastronómico",
    photo: `https://picsum.photos/400/400?random=0.guest4`,
    slug: "chef-roberto-santos",
  },
  {
    name: "DJ Alejandro Cruz",
    role: "Productor Musical",
    photo: `https://picsum.photos/400/400?random=0.guest5`,
    slug: "dj-alejandro-cruz",
  },
];

export default function GuestSection() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-purple-deep/15 to-dark" />

      <div className="relative z-10 mx-auto max-w-7xl container-padding">
        <SectionHeading
          accent="Invitados Destacados"
          title="Voces que inspiran"
          subtitle="Conoce a las personas extraordinarias que han compartido sus historias en nuestro programa."
        />

        <div className="flex flex-wrap justify-center gap-10 lg:gap-14">
          {guests.map((guest, i) => (
            <GuestCard key={guest.slug} {...guest} index={i} />
          ))}
        </div>

        <div className="text-center mt-16">
          <Link
            href="/invitados"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border-2 border-gold/30 text-gold font-semibold hover:bg-gold/10 hover:border-gold/50 hover:-translate-y-0.5 transition-all duration-300"
          >
            Ver Todos los Invitados
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
