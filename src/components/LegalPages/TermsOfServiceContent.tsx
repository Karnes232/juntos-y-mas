"use client";

import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

const sections = [
  {
    title: "1. Aceptación de los Términos",
    content: [
      "Al acceder y utilizar el sitio web de Juntos y Más (en adelante, \"el Sitio\"), usted acepta estar sujeto a estos Términos de Servicio. Si no está de acuerdo con alguno de estos términos, le rogamos que no utilice el Sitio.",
      "Nos reservamos el derecho de modificar estos términos en cualquier momento. Su uso continuado del Sitio después de cualquier cambio constituye su aceptación de los nuevos términos.",
    ],
  },
  {
    title: "2. Descripción del Servicio",
    content: [
      "Juntos y Más es un programa de entrevistas y entretenimiento producido desde Punta Cana, República Dominicana. El Sitio proporciona acceso a episodios del programa, artículos de blog, información sobre invitados, oportunidades de patrocinio y otros contenidos relacionados.",
    ],
  },
  {
    title: "3. Uso Permitido",
    content: [
      "Usted se compromete a utilizar el Sitio únicamente para fines legales y de acuerdo con estos términos. Queda prohibido:",
      "• Reproducir, duplicar, copiar, vender o explotar cualquier parte del Sitio con fines comerciales sin autorización expresa.\n• Utilizar el Sitio de manera que pueda dañar, deshabilitar o perjudicar su funcionamiento.\n• Intentar acceder sin autorización a cualquier parte del Sitio o sus sistemas.\n• Utilizar el contenido del Sitio para difamar, acosar o perjudicar a terceros.\n• Enviar contenido malicioso, spam o material no solicitado a través de los formularios del Sitio.",
    ],
  },
  {
    title: "4. Propiedad Intelectual",
    content: [
      "Todo el contenido del Sitio, incluyendo pero no limitado a textos, gráficos, logotipos, imágenes, videos, clips de audio, compilaciones de datos y software, es propiedad de Juntos y Más o de sus respectivos propietarios y está protegido por las leyes de propiedad intelectual.",
      "La marca \"Juntos y Más\", el logotipo y todos los elementos visuales asociados son marcas registradas. No se concede ninguna licencia o derecho de uso sin autorización previa por escrito.",
    ],
  },
  {
    title: "5. Contenido de Terceros",
    content: [
      "El Sitio puede contener enlaces a sitios web de terceros, contenido integrado de plataformas como YouTube, y referencias a productos o servicios de terceros. No somos responsables del contenido, las políticas de privacidad ni las prácticas de estos sitios o servicios externos.",
      "La inclusión de enlaces o contenido de terceros no implica respaldo o afiliación con dichos terceros.",
    ],
  },
  {
    title: "6. Envío de Contenido",
    content: [
      "Al enviar información a través de los formularios del Sitio (solicitudes para ser invitado, formularios de contacto, consultas de patrocinio), usted:",
      "• Declara que la información proporcionada es veraz y precisa.\n• Otorga a Juntos y Más el derecho de utilizar dicha información para los fines indicados.\n• Acepta que podemos contactarle en relación con su envío.\n• Entiende que el envío de una solicitud no garantiza participación en el programa.",
    ],
  },
  {
    title: "7. Suscripciones y Comunicaciones",
    content: [
      "Al suscribirse a nuestro boletín o proporcionar su correo electrónico, acepta recibir comunicaciones periódicas sobre nuevos episodios, artículos y novedades del programa.",
      "Puede cancelar su suscripción en cualquier momento utilizando el enlace de cancelación incluido en cada comunicación o contactándonos directamente.",
    ],
  },
  {
    title: "8. Limitación de Responsabilidad",
    content: [
      "El Sitio y su contenido se proporcionan \"tal cual\" y \"según disponibilidad\". No garantizamos que el Sitio esté libre de errores, virus o interrupciones.",
      "En ningún caso Juntos y Más, sus directores, empleados o colaboradores serán responsables por daños directos, indirectos, incidentales, especiales o consecuentes derivados del uso o la imposibilidad de uso del Sitio.",
    ],
  },
  {
    title: "9. Indemnización",
    content: [
      "Usted acepta indemnizar y mantener indemne a Juntos y Más y sus colaboradores frente a cualquier reclamación, daño, pérdida o gasto (incluidos honorarios legales) derivados de su uso del Sitio o de la violación de estos términos.",
    ],
  },
  {
    title: "10. Ley Aplicable",
    content: [
      "Estos Términos de Servicio se regirán e interpretarán de acuerdo con las leyes de la República Dominicana. Cualquier disputa será sometida a la jurisdicción de los tribunales competentes de la República Dominicana.",
    ],
  },
  {
    title: "11. Contacto",
    content: [
      "Para cualquier pregunta o inquietud sobre estos Términos de Servicio, puede contactarnos en:",
      "• Correo electrónico: info@juntosymas.com\n• Teléfono: +1 (809) 123-4567\n• Dirección: Punta Cana, República Dominicana",
    ],
  },
];

export default function TermsOfServiceContent() {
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
              <FileText size={28} className="text-gold" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-heading)] text-white">
                Términos de Servicio
              </h1>
              <p className="text-silver/60 text-sm mt-1">
                Última actualización: 25 de marzo de 2026
              </p>
            </div>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll delay={0.2}>
          <p className="text-silver/80 leading-relaxed mb-10 text-lg">
            Bienvenido al sitio web de{" "}
            <strong className="text-white">Juntos y Más</strong>. Estos
            términos y condiciones regulan el uso de nuestro sitio web y los
            servicios que ofrecemos. Por favor, léalos cuidadosamente antes de
            utilizar el Sitio.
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
