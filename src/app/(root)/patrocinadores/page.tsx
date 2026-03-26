import type { Metadata } from "next";
import SponsorsPageContent from "@/components/SponsorsPage/SponsorsPageContent";

export const metadata: Metadata = {
  title: "Patrocinadores",
  description:
    "Oportunidades de patrocinio para Juntos y Más: estadísticas de audiencia, planes Bronce, Plata y Oro, y contacto para propuestas desde Punta Cana.",
};

export default function SponsorsPage() {
  return <SponsorsPageContent />;
}
