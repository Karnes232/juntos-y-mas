"use client";

import { Play } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

const clips = [
  {
    title: "\"La clave es la autenticidad\"",
    guest: "María Elena Rodríguez",
    videoUrl:
      "https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
  },
  {
    title: "\"El Caribe tiene una energía única\"",
    guest: "Carlos Mendoza",
    videoUrl:
      "https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
  },
  {
    title: "\"La música es nuestra identidad\"",
    guest: "DJ Alejandro Cruz",
    videoUrl:
      "https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
  },
];

export default function ClipsSection() {
  return (
    <section className="py-32 bg-dark">
      <div className="mx-auto max-w-7xl container-padding">
        <SectionHeading
          accent="Momentos Destacados"
          title="Clips que inspiran"
          subtitle="Los mejores momentos de nuestras conversaciones, condensados para ti."
        />

        <div className="grid md:grid-cols-3 gap-8">
          {clips.map((clip, i) => (
            <AnimateOnScroll key={clip.title} delay={i * 0.15}>
              <div className="group relative aspect-[9/16] sm:aspect-[9/14] rounded-2xl overflow-hidden border border-dark-border cursor-pointer hover:border-gold/30 transition-all duration-500">
                <video
                  src={clip.videoUrl}
                  className="absolute inset-0 w-full h-full object-cover"
                  muted
                  playsInline
                  loop
                  onMouseEnter={(e) => e.currentTarget.play()}
                  onMouseLeave={(e) => {
                    e.currentTarget.pause();
                    e.currentTarget.currentTime = 0;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-transparent" />

                <div className="absolute inset-0 flex items-center justify-center opacity-100 group-hover:opacity-0 transition-opacity duration-300">
                  <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
                    <Play
                      size={24}
                      className="text-white ml-1"
                      fill="currentColor"
                    />
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-gold text-xs font-semibold tracking-wider uppercase mb-1">
                    {clip.guest}
                  </p>
                  <h3 className="text-white font-bold font-[family-name:var(--font-accent)] text-xl">
                    {clip.title}
                  </h3>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
