import type { Metadata } from "next";
import ContactPageContent from "@/components/ContactPage/ContactPageContent";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contacta al equipo de Juntos y Más en Punta Cana: correo, teléfono, WhatsApp y formulario para consultas y colaboraciones.",
};

export default function ContactPage() {
  return <ContactPageContent />;
}
