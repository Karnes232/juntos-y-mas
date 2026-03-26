"use client";

import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

const sections = [
  {
    title: "1. Información que Recopilamos",
    content: [
      "Recopilamos información que usted nos proporciona directamente, como cuando se suscribe a nuestro boletín, completa un formulario de contacto, solicita ser invitado al programa o interactúa con nuestro contenido.",
      "La información puede incluir: nombre completo, dirección de correo electrónico, número de teléfono, ocupación, enlaces a redes sociales y cualquier otra información que decida compartir voluntariamente.",
    ],
  },
  {
    title: "2. Uso de la Información",
    content: [
      "Utilizamos la información recopilada para los siguientes fines:",
      "• Enviar boletines informativos y actualizaciones sobre nuevos episodios.\n• Responder a consultas y solicitudes de contacto.\n• Procesar solicitudes para ser invitado al programa.\n• Gestionar relaciones con patrocinadores.\n• Mejorar nuestro sitio web y la experiencia del usuario.\n• Cumplir con obligaciones legales aplicables.",
    ],
  },
  {
    title: "3. Protección de Datos",
    content: [
      "Implementamos medidas de seguridad técnicas y organizativas apropiadas para proteger su información personal contra el acceso no autorizado, la alteración, la divulgación o la destrucción.",
      "Sin embargo, ningún método de transmisión por Internet o almacenamiento electrónico es 100% seguro. Aunque nos esforzamos por proteger su información, no podemos garantizar su seguridad absoluta.",
    ],
  },
  {
    title: "4. Cookies y Tecnologías Similares",
    content: [
      "Nuestro sitio web puede utilizar cookies y tecnologías similares para mejorar su experiencia de navegación, analizar el tráfico del sitio y personalizar el contenido.",
      "Usted puede configurar su navegador para rechazar cookies, aunque esto podría afectar algunas funcionalidades del sitio.",
    ],
  },
  {
    title: "5. Compartir Información con Terceros",
    content: [
      "No vendemos, comercializamos ni transferimos su información personal a terceros sin su consentimiento, excepto en los siguientes casos:",
      "• Proveedores de servicios que nos ayudan a operar el sitio web.\n• Cuando sea requerido por ley o por una orden judicial.\n• Para proteger nuestros derechos, propiedad o seguridad.",
    ],
  },
  {
    title: "6. Contenido Integrado de Terceros",
    content: [
      "Nuestro sitio web incluye contenido integrado de plataformas como YouTube. Estas plataformas pueden recopilar datos sobre usted según sus propias políticas de privacidad. Le recomendamos revisar las políticas de privacidad de estos servicios.",
    ],
  },
  {
    title: "7. Sus Derechos",
    content: [
      "Usted tiene derecho a:",
      "• Acceder a la información personal que tenemos sobre usted.\n• Solicitar la corrección de datos inexactos.\n• Solicitar la eliminación de sus datos personales.\n• Oponerse al procesamiento de sus datos.\n• Retirar su consentimiento en cualquier momento.",
      "Para ejercer cualquiera de estos derechos, contáctenos a través de info@juntosymas.com.",
    ],
  },
  {
    title: "8. Cambios en esta Política",
    content: [
      "Nos reservamos el derecho de actualizar esta política de privacidad en cualquier momento. Los cambios serán publicados en esta página con la fecha de la última actualización. Le recomendamos revisar esta política periódicamente.",
    ],
  },
  {
    title: "9. Contacto",
    content: [
      "Si tiene preguntas sobre esta política de privacidad o sobre cómo manejamos su información personal, puede contactarnos en:",
      "• Correo electrónico: info@juntosymas.com\n• Teléfono: +1 (809) 123-4567\n• Dirección: Punta Cana, República Dominicana",
    ],
  },
];

export default function PrivacyPolicyContent() {
  return (
    <div className="pt-28 pb-20">
      <div className="mx-auto max-w-4xl container-padding">
        <AnimateOnScroll>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-gold hover:text-gold-soft transition-colors mb-8"
          >
            <ArrowLeft size={16} />
            Volver al Inicio
          </Link>
        </AnimateOnScroll>

        <AnimateOnScroll delay={0.1}>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-deep to-purple-accent flex items-center justify-center">
              <Shield size={28} className="text-gold" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-heading)] text-white">
                Política de Privacidad
              </h1>
              <p className="text-silver/60 text-sm mt-1">
                Última actualización: 25 de marzo de 2026
              </p>
            </div>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll delay={0.2}>
          <p className="text-silver/80 leading-relaxed mb-10 text-lg">
            En <strong className="text-white">Juntos y Más</strong>, valoramos
            y respetamos su privacidad. Esta política describe cómo
            recopilamos, usamos y protegemos su información personal cuando
            visita nuestro sitio web o interactúa con nuestro contenido.
          </p>
        </AnimateOnScroll>

        <div className="space-y-10">
          {sections.map((section, i) => (
            <AnimateOnScroll key={section.title} delay={0.1 * i}>
              <div className="p-6 sm:p-8 rounded-2xl bg-dark-card border border-dark-border">
                <h2 className="text-xl font-bold font-[family-name:var(--font-heading)] text-white mb-4">
                  {section.title}
                </h2>
                {section.content.map((paragraph, j) => (
                  <p
                    key={j}
                    className="text-silver/70 leading-relaxed mb-3 last:mb-0 whitespace-pre-line"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </div>
  );
}
