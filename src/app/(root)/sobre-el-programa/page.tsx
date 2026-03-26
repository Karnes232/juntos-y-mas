import type { Metadata } from "next";
import AboutPageContent from "@/components/AboutPage/AboutPageContent";

export const metadata: Metadata = {
  title: "Sobre el programa",
  description:
    "Conoce el origen, la misión y los valores de Juntos y Más, el talk show desde Punta Cana que celebra historias auténticas del Caribe.",
};

export default function AboutPage() {
  return <AboutPageContent />;
}
