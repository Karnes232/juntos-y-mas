import type { Metadata } from "next";
import BeAGuestPageContent from "@/components/BeAGuestPage/BeAGuestPageContent";

export const metadata: Metadata = {
  title: "Ser invitado",
  description:
    "Postúlate para ser invitado en Juntos y Más: beneficios, formulario de solicitud y testimonios de quienes ya participaron desde Punta Cana.",
};

export default function BeAGuestPage() {
  return <BeAGuestPageContent />;
}
