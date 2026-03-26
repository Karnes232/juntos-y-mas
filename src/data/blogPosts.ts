export type BlogSection =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "blockquote"; text: string };

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  thumbnail: string;
  metaDescription: string;
  sections: BlogSection[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "turismo-sostenible-punta-cana",
    title: "Turismo sostenible: el futuro ya se graba en Punta Cana",
    excerpt:
      "Cómo los hoteles y la comunidad local trabajan juntos para proteger el paraíso que todos disfrutamos.",
    category: "Turismo",
    date: "20 mar 2026",
    thumbnail: "https://picsum.photos/800/500?random=0.blog1",
    metaDescription:
      "Reflexiones sobre turismo responsable en Punta Cana y el papel de los medios para visibilizar buenas prácticas.",
    sections: [
      {
        type: "paragraph",
        text: "Punta Cana no es solo arena blanca y palmeras: es un ecosistema donde viven miles de familias y llegan millones de visitantes cada año. En Juntos y Más hemos conversado con líderes del sector que apuestan por un modelo donde el crecimiento económico no destruya lo que hace único a este destino.",
      },
      {
        type: "heading",
        text: "Cuando el lujo encuentra la responsabilidad",
      },
      {
        type: "paragraph",
        text: "Los proyectos de eficiencia hídrica, energías renovables y apoyo a proveedores locales dejan de ser tendencia de marketing para convertirse en requisitos de una industria que mira a largo plazo. El televidente también juega un papel: elegir experiencias que respeten el entorno es una forma de votar con los pies.",
      },
      {
        type: "blockquote",
        text: "El mejor souvenir que un turista puede llevarse es la certeza de haber dejado un impacto positivo, por pequeño que sea.",
      },
      {
        type: "paragraph",
        text: "Seguiremos acercando estas historias desde el plató, porque contar el Caribe con honestidad es parte de nuestra misión.",
      },
    ],
  },
  {
    slug: "cultura-ritmos-caribe",
    title: "Merengue, bachata y la identidad que sale al aire",
    excerpt:
      "Un recorrido por los ritmos que definen República Dominicana y cómo suenan en cada episodio del programa.",
    category: "Cultura",
    date: "18 mar 2026",
    thumbnail: "https://picsum.photos/800/500?random=0.blog2",
    metaDescription:
      "La música dominicana en el corazón de Juntos y Más: merengue, bachata y cultura popular.",
    sections: [
      {
        type: "paragraph",
        text: "Antes de cada entrevista, en el control revisamos la banda sonora con el mismo cuidado que la iluminación. La música dominicana no es un adorno: es el lenguaje emocional con el que acompañamos las historias de nuestros invitados.",
      },
      {
        type: "heading",
        text: "Del salón al estudio de televisión",
      },
      {
        type: "paragraph",
        text: "Desde clásicos inmortales hasta propuestas jóvenes que mezclan géneros, la selección refleja la diversidad de un país que baila en cada esquina. Cuando un artista cruza la puerta del plató, muchas veces la conversación deriva hacia sus raíces y eso enriquece el programa.",
      },
      {
        type: "blockquote",
        text: "La cultura no se guarda en un museo: vive en la voz del pueblo y en cada acorde.",
      },
      {
        type: "paragraph",
        text: "Pronto compartiremos listas curadas con los temas que más han resonado con ustedes en redes. ¡Estén atentos!",
      },
    ],
  },
  {
    slug: "tecnologia-ia-entretenimiento",
    title: "Inteligencia artificial y televisión: amenaza u oportunidad",
    excerpt:
      "Qué opinan productores y creadores dominicanos sobre las herramientas que están transformando el entretenimiento.",
    category: "Tecnología",
    date: "15 mar 2026",
    thumbnail: "https://picsum.photos/800/500?random=0.blog3",
    metaDescription:
      "Debate sobre IA en la producción de TV y contenidos en español desde el Caribe.",
    sections: [
      {
        type: "paragraph",
        text: "La conversación sobre inteligencia artificial ya no es futurista: está en guiones, edición, diseño gráfico y distribución. En episodios recientes, invitados del mundo audiovisual compartieron visiones encontradas, todas legítimas.",
      },
      {
        type: "heading",
        text: "Automatizar lo repetible, humanizar lo esencial",
      },
      {
        type: "paragraph",
        text: "Hay consenso en algo: la empatía de una entrevista en vivo, la mirada del conductor y la espontaneidad del invitado no se generan con un prompt. La tecnología puede acelerar tareas, pero el alma del talk show sigue siendo humana.",
      },
      {
        type: "blockquote",
        text: "Usamos la IA como asistente, no como sustituto del criterio editorial ni del respeto al público.",
      },
      {
        type: "paragraph",
        text: "Seguiremos explorando el tema con expertos locales e internacionales. Sus comentarios en redes alimentan el debate.",
      },
    ],
  },
  {
    slug: "detras-camaras-juntos-y-mas",
    title: "Detrás de cámaras: un día en Juntos y Más",
    excerpt:
      "Luces, cámaras y mucho café: así se prepara cada emisión desde nuestro hogar en Punta Cana.",
    category: "Behind the Scenes",
    date: "12 mar 2026",
    thumbnail: "https://picsum.photos/800/500?random=0.blog4",
    metaDescription:
      "Un vistazo al detrás de escena del programa Juntos y Más: producción, equipo y ambiente en Punta Cana.",
    sections: [
      {
        type: "paragraph",
        text: "Las 6:00 a. m. el estudio aún huele a café recién hecho. Sonido revisa microfonía, cámara marca puntos de luz y el equipo de producción confirma el orden del día. Lo que ven en pantalla es el resultado de horas de ensayo y coordinación.",
      },
      {
        type: "heading",
        text: "El minuto antes del aire",
      },
      {
        type: "paragraph",
        text: "Hay risas nerviosas, últimos apuntes en el teleprompter y el gesto de “¡silencio, grabando!” que concentra a todos. Ese ritual, repetido episodio tras episodio, construye la confianza que notan quienes nos ven desde casa.",
      },
      {
        type: "blockquote",
        text: "Cuando las luces se encienden, el equipo desaparece y solo queda la conversación. Así debe ser.",
      },
      {
        type: "paragraph",
        text: "Pronto publicaremos fotos exclusivas de la nueva temporada. Gracias por acompañarnos detrás del telón.",
      },
    ],
  },
  {
    slug: "comunidad-voces-oyentes",
    title: "Voces de la comunidad: ustedes hacen el programa",
    excerpt:
      "Mensajes, historias y preguntas del público que inspiran temas y invitados en Juntos y Más.",
    category: "Comunidad",
    date: "10 mar 2026",
    thumbnail: "https://picsum.photos/800/500?random=0.blog5",
    metaDescription:
      "La audiencia de Juntos y Más: cómo participan oyentes y seguidores en la agenda del programa.",
    sections: [
      {
        type: "paragraph",
        text: "Cada semana recibimos cientos de mensajes. Algunos proponen invitados, otros comparten vivencias que merecen ser escuchadas en un formato más amplio. Ese diálogo constante redefine lo que significa hacer televisión en 2026.",
      },
      {
        type: "heading",
        text: "De la pantalla a la conversación real",
      },
      {
        type: "paragraph",
        text: "Seleccionamos con criterio editorial, pero siempre dejamos espacio para la sorpresa: el testimonio anónimo que llega por la web o el comentario que se vuelve viral y abre un tema social urgente.",
      },
      {
        type: "blockquote",
        text: "Sin ustedes, Juntos y Más sería un monólogo. Con ustedes, es un coro.",
      },
      {
        type: "paragraph",
        text: "Sigan escribiéndonos por los canales oficiales. Leemos todo, aunque no podamos responder a cada mensaje.",
      },
    ],
  },
  {
    slug: "turismo-experiencias-autenticas",
    title: "Más allá del resort: experiencias auténticas en el Este",
    excerpt:
      "Pueblos, mercados y rutas locales que los guías de Juntos y Más recomiendan con el corazón.",
    category: "Turismo",
    date: "8 mar 2026",
    thumbnail: "https://picsum.photos/800/500?random=0.blog6",
    metaDescription:
      "Turismo auténtico en el Este dominicano: recomendaciones desde el programa Juntos y Más.",
    sections: [
      {
        type: "paragraph",
        text: "La zona hotelera ofrece comodidad de clase mundial, pero República Dominicana guarda tesoros a pocos kilómetros: playas menos concurridas, fogones familiares y artesanos que cuentan la historia con las manos.",
      },
      {
        type: "heading",
        text: "Conectar con quien vive aquí todo el año",
      },
      {
        type: "paragraph",
        text: "En varios episodios hemos llevado la cámara fuera del estudio para mostrar esos encuentros. La respuesta del público confirma que hay hambre de contenido que vaya más allá del folleto turístico.",
      },
      {
        type: "blockquote",
        text: "Un viaje memorable se mide por las personas que conoces, no solo por los metros cuadrados de la suite.",
      },
      {
        type: "paragraph",
        text: "Próximamente, una miniserie de cortos sobre productores locales. No se la pierdan.",
      },
    ],
  },
  {
    slug: "cultura-cine-dominicano",
    title: "Cine dominicano: nuevas voces y público hambriento de historias propias",
    excerpt:
      "Directores y actores conversan sobre el momento que vive la industria en el país y en el Caribe.",
    category: "Cultura",
    date: "5 mar 2026",
    thumbnail: "https://picsum.photos/800/500?random=0.blog7",
    metaDescription:
      "El cine dominicano en conversación en Juntos y Más: talento, desafíos y futuro.",
    sections: [
      {
        type: "paragraph",
        text: "Las salas recuperan público y las plataformas amplían el alcance de películas hechas aquí. El reto sigue siendo el financiamiento y la distribución, pero la calidad narrativa y técnica da saltos visibles.",
      },
      {
        type: "heading",
        text: "Historias que solo este suelo puede contar",
      },
      {
        type: "paragraph",
        text: "Desde dramas urbanos hasta comedias con sabor caribeño, los guionistas están explorando identidades híbridas, migración y memoria colectiva. En el programa celebramos cada estreno que pone el acento en lo nuestro.",
      },
      {
        type: "blockquote",
        text: "El cine no imita a Hollywood: cuando es honesto, encuentra su propia luz.",
      },
      {
        type: "paragraph",
        text: "Muy pronto, mesa redonda con jóvenes realizadores. Sus preguntas guiarán parte del debate.",
      },
    ],
  },
  {
    slug: "tecnologia-redes-programa-tv",
    title: "Redes sociales y TV tradicional: el matrimonio imperfecto que funciona",
    excerpt:
      "Cómo Juntos y Más amplifica cada episodio en digital sin perder la esencia del formato talk show.",
    category: "Tecnología",
    date: "3 mar 2026",
    thumbnail: "https://picsum.photos/800/500?random=0.blog8",
    metaDescription:
      "Estrategia digital del programa Juntos y Más: redes, clips y comunidad en línea.",
    sections: [
      {
        type: "paragraph",
        text: "El prime time sigue siendo sagrado, pero el clip de dos minutos en vertical puede llegar a quien nunca enciende el televisor tradicional. Nuestro equipo digital trabaja en paralelo con producción para que cada momento fuerte tenga segunda vida en redes.",
      },
      {
        type: "heading",
        text: "Clip viral, conversación profunda",
      },
      {
        type: "paragraph",
        text: "No todo se resume a vistas: medimos también el tiempo de reproducción y los comentarios cualitativos. Un fragmento divertido puede ser la puerta de entrada a una entrevista completa sobre un tema serio.",
      },
      {
        type: "blockquote",
        text: "La pantalla chica y la grande no compiten: se complementan cuando el mensaje es coherente.",
      },
      {
        type: "paragraph",
        text: "Activen notificaciones en nuestras redes para no perderse adelantos y contenido exclusivo.",
      },
    ],
  },
  {
    slug: "comunidad-encuentro-punta-cana",
    title: "Encuentro en Punta Cana: cuando la audiencia sube al escenario",
    excerpt:
      "Crónica del primer encuentro presencial con fans del programa y lo que viene en 2026.",
    category: "Comunidad",
    date: "1 mar 2026",
    thumbnail: "https://picsum.photos/800/500?random=0.blog9",
    metaDescription:
      "Encuentro con la comunidad de Juntos y Más en Punta Cana: eventos y participación del público.",
    sections: [
      {
        type: "paragraph",
        text: "El sol de la tarde, el olor a sal y cientos de rostros conocidos solo por comentarios en pantalla: así fue nuestro primer encuentro abierto con la comunidad. Hubo música en vivo, firma de autógrafos y una ronda de preguntas sin filtro.",
      },
      {
        type: "heading",
        text: "Promesa cumplida, promesa renovada",
      },
      {
        type: "paragraph",
        text: "Durante años dijimos que algún día tendríamos que vernos las caras fuera del chat. Ese día llegó y superó expectativas. Estamos planificando fechas en otras ciudades con la misma energía.",
      },
      {
        type: "blockquote",
        text: "Juntos y Más es el nombre del programa, pero el “más” son ustedes.",
      },
      {
        type: "paragraph",
        text: "Detalles del próximo evento se anunciarán primero en este blog y en nuestras redes oficiales.",
      },
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getRelatedBlogPosts(
  slug: string,
  limit = 3
): Omit<BlogPost, "sections" | "metaDescription">[] {
  const current = getPostBySlug(slug);
  if (!current) return [];

  const sameCategory = blogPosts.filter(
    (p) => p.slug !== slug && p.category === current.category
  );
  const rest = blogPosts.filter(
    (p) => p.slug !== slug && p.category !== current.category
  );
  const ordered = [...sameCategory, ...rest];
  return ordered.slice(0, limit).map(
    ({ sections: _s, metaDescription: _m, ...card }) => card
  );
}
