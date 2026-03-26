export type GuestEpisode = {
  title: string;
  guest: string;
  description: string;
  thumbnail: string;
  slug: string;
  episodeNumber: number;
  duration?: string;
};

export type GuestSocial = {
  instagram?: string;
  twitter?: string;
  facebook?: string;
  youtube?: string;
  linkedin?: string;
};

export type GuestRecord = {
  slug: string;
  name: string;
  role: string;
  photo: string;
  bio: string[];
  social: GuestSocial;
  episodes: GuestEpisode[];
};

export const GUESTS: GuestRecord[] = [
  {
    slug: "maria-elena-rodriguez",
    name: "María Elena Rodríguez",
    role: "Directora de Turismo Sostenible",
    photo: "https://picsum.photos/400/400?random=101",
    bio: [
      "María Elena lleva más de quince años impulsando prácticas de turismo responsable en el Caribe. Su trabajo conecta a comunidades locales con la industria hotelera de Punta Cana.",
      "En Juntos y Más compartió su visión sobre el equilibrio entre crecimiento y conservación, y por qué el futuro del destino pasa por escuchar a quienes lo habitan cada día.",
    ],
    social: {
      instagram: "https://instagram.com",
      twitter: "https://twitter.com",
      linkedin: "https://linkedin.com",
    },
    episodes: [
      {
        title: "El Futuro del Turismo en Punta Cana",
        guest: "María Elena Rodríguez",
        description:
          "Una conversación profunda sobre el crecimiento turístico, la sostenibilidad y las oportunidades.",
        thumbnail: "https://picsum.photos/800/450?random=0.epp1",
        slug: "futuro-turismo-punta-cana",
        episodeNumber: 24,
        duration: "52 min",
      },
      {
        title: "Medio Ambiente y Conciencia",
        guest: "Dr. Andrés Peña",
        description:
          "Los retos ambientales del Caribe y las iniciativas que están marcando la diferencia.",
        thumbnail: "https://picsum.photos/800/450?random=0.epp9",
        slug: "medio-ambiente-conciencia",
        episodeNumber: 16,
        duration: "51 min",
      },
    ],
  },
  {
    slug: "carlos-mendoza",
    name: "Carlos Mendoza",
    role: "Emprendedor y consultor digital",
    photo: "https://picsum.photos/400/400?random=102",
    bio: [
      "Carlos fundó varias startups enfocadas en soluciones digitales para pymes en República Dominicana y el Caribe.",
      "Su episodio destaca cómo la tecnología abre puertas fuera de las grandes ciudades y qué aprendió al construir negocios desde Punta Cana.",
    ],
    social: {
      instagram: "https://instagram.com",
      youtube: "https://youtube.com",
    },
    episodes: [
      {
        title: "Emprendimiento Digital en el Caribe",
        guest: "Carlos Mendoza",
        description:
          "Exploramos las oportunidades del emprendimiento digital y cómo la tecnología está transformando los negocios.",
        thumbnail: "https://picsum.photos/800/450?random=0.epp2",
        slug: "emprendimiento-digital-caribe",
        episodeNumber: 23,
        duration: "48 min",
      },
      {
        title: "Educación y Transformación Social",
        guest: "Dra. Ana Martínez",
        description:
          "Cómo la educación está cambiando vidas y comunidades en Punta Cana y más allá.",
        thumbnail: "https://picsum.photos/800/450?random=0.epp6",
        slug: "educacion-transformacion",
        episodeNumber: 19,
        duration: "47 min",
      },
    ],
  },
  {
    slug: "lucia-fernandez",
    name: "Lucía Fernández",
    role: "Artista visual y curadora cultural",
    photo: "https://picsum.photos/400/400?random=103",
    bio: [
      "Lucía exhibe su obra entre Santo Domingo, Punta Cana y ferias internacionales, siempre con la identidad dominicana en el centro.",
      "Hablamos de arte público, memoria colectiva y cómo la cultura local se proyecta al mundo desde la costa este.",
    ],
    social: {
      instagram: "https://instagram.com",
      facebook: "https://facebook.com",
    },
    episodes: [
      {
        title: "Arte y Cultura Dominicana",
        guest: "Lucía Fernández",
        description:
          "Un recorrido por las expresiones artísticas que definen la identidad cultural dominicana.",
        thumbnail: "https://picsum.photos/800/450?random=0.epp3",
        slug: "arte-cultura-dominicana",
        episodeNumber: 22,
        duration: "55 min",
      },
      {
        title: "Moda Caribeña con Raíces",
        guest: "Isabella Reyes",
        description:
          "La moda dominicana y su creciente presencia en las pasarelas internacionales.",
        thumbnail: "https://picsum.photos/800/450?random=0.epp8",
        slug: "moda-caribena-raices",
        episodeNumber: 17,
        duration: "44 min",
      },
      {
        title: "Gastronomía que Cuenta Historias",
        guest: "Chef Roberto Santos",
        description:
          "La cocina dominicana como vehículo cultural: tradiciones, innovación y sabores.",
        thumbnail: "https://picsum.photos/800/450?random=0.epp4",
        slug: "gastronomia-historias",
        episodeNumber: 21,
        duration: "42 min",
      },
    ],
  },
  {
    slug: "roberto-santos",
    name: "Chef Roberto Santos",
    role: "Chef ejecutivo y embajador gastronómico",
    photo: "https://picsum.photos/400/400?random=104",
    bio: [
      "Roberto fusiona recetas de campo y mar con técnicas contemporáneas, llevando sabores dominicanos a menús de alto nivel.",
      "En el programa recordó historias familiares detrás de cada plato y la importancia de los productores locales en Punta Cana.",
    ],
    social: {
      instagram: "https://instagram.com",
      youtube: "https://youtube.com",
    },
    episodes: [
      {
        title: "Gastronomía que Cuenta Historias",
        guest: "Chef Roberto Santos",
        description:
          "La cocina dominicana como vehículo cultural: tradiciones, innovación y sabores.",
        thumbnail: "https://picsum.photos/800/450?random=0.epp4",
        slug: "gastronomia-historias",
        episodeNumber: 21,
        duration: "42 min",
      },
      {
        title: "El Futuro del Turismo en Punta Cana",
        guest: "María Elena Rodríguez",
        description:
          "Una conversación profunda sobre el crecimiento turístico, la sostenibilidad y las oportunidades.",
        thumbnail: "https://picsum.photos/800/450?random=0.epp1",
        slug: "futuro-turismo-punta-cana",
        episodeNumber: 24,
        duration: "52 min",
      },
    ],
  },
  {
    slug: "alejandro-cruz",
    name: "DJ Alejandro Cruz",
    role: "Productor musical y DJ internacional",
    photo: "https://picsum.photos/400/400?random=105",
    bio: [
      "Alejandro mezcla merengue, bachata y ritmos urbanos en escenarios de Europa, Norteamérica y el Caribe.",
      "Conversamos sobre la exportación de la música dominicana y el papel de Punta Cana como vitrina cultural nocturna.",
    ],
    social: {
      instagram: "https://instagram.com",
      twitter: "https://twitter.com",
      youtube: "https://youtube.com",
    },
    episodes: [
      {
        title: "Música que Mueve al Mundo",
        guest: "DJ Alejandro Cruz",
        description:
          "Desde el merengue hasta los ritmos urbanos, el impacto global de la música dominicana.",
        thumbnail: "https://picsum.photos/800/450?random=0.epp5",
        slug: "musica-mueve-mundo",
        episodeNumber: 20,
        duration: "50 min",
      },
      {
        title: "Emprendimiento Digital en el Caribe",
        guest: "Carlos Mendoza",
        description:
          "Exploramos las oportunidades del emprendimiento digital y cómo la tecnología está transformando los negocios.",
        thumbnail: "https://picsum.photos/800/450?random=0.epp2",
        slug: "emprendimiento-digital-caribe",
        episodeNumber: 23,
        duration: "48 min",
      },
      {
        title: "Deporte y Comunidad",
        guest: "Miguel Ángel Torres",
        description:
          "El poder del deporte para unir comunidades y crear oportunidades.",
        thumbnail: "https://picsum.photos/800/450?random=0.epp7",
        slug: "deporte-comunidad",
        episodeNumber: 18,
        duration: "38 min",
      },
    ],
  },
  {
    slug: "ana-martinez",
    name: "Dra. Ana Martínez",
    role: "Educadora y activista social",
    photo: "https://picsum.photos/400/400?random=106",
    bio: [
      "La Dra. Martínez coordina programas de alfabetización y becas para jóvenes en comunidades de la región este.",
      "Su mensaje en Juntos y Más: la educación de calidad es el motor más poderoso para romper ciclos y abrir oportunidades reales.",
    ],
    social: {
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
    },
    episodes: [
      {
        title: "Educación y Transformación Social",
        guest: "Dra. Ana Martínez",
        description:
          "Cómo la educación está cambiando vidas y comunidades en Punta Cana y más allá.",
        thumbnail: "https://picsum.photos/800/450?random=0.epp6",
        slug: "educacion-transformacion",
        episodeNumber: 19,
        duration: "47 min",
      },
      {
        title: "Deporte y Comunidad",
        guest: "Miguel Ángel Torres",
        description:
          "El poder del deporte para unir comunidades y crear oportunidades.",
        thumbnail: "https://picsum.photos/800/450?random=0.epp7",
        slug: "deporte-comunidad",
        episodeNumber: 18,
        duration: "38 min",
      },
    ],
  },
  {
    slug: "miguel-angel-torres",
    name: "Miguel Ángel Torres",
    role: "Exatleta y fundación deportiva",
    photo: "https://picsum.photos/400/400?random=107",
    bio: [
      "Miguel Ángel dedicó su carrera profesional al baloncesto y hoy dirige una fundación que construye canchas y becas para niños.",
      "En el set hablamos de disciplina, liderazgo y cómo el deporte transforma barrios enteros en Punta Cana y Verón.",
    ],
    social: {
      instagram: "https://instagram.com",
      twitter: "https://twitter.com",
    },
    episodes: [
      {
        title: "Deporte y Comunidad",
        guest: "Miguel Ángel Torres",
        description:
          "El poder del deporte para unir comunidades y crear oportunidades.",
        thumbnail: "https://picsum.photos/800/450?random=0.epp7",
        slug: "deporte-comunidad",
        episodeNumber: 18,
        duration: "38 min",
      },
      {
        title: "Educación y Transformación Social",
        guest: "Dra. Ana Martínez",
        description:
          "Cómo la educación está cambiando vidas y comunidades en Punta Cana y más allá.",
        thumbnail: "https://picsum.photos/800/450?random=0.epp6",
        slug: "educacion-transformacion",
        episodeNumber: 19,
        duration: "47 min",
      },
      {
        title: "Música que Mueve al Mundo",
        guest: "DJ Alejandro Cruz",
        description:
          "Desde el merengue hasta los ritmos urbanos, el impacto global de la música dominicana.",
        thumbnail: "https://picsum.photos/800/450?random=0.epp5",
        slug: "musica-mueve-mundo",
        episodeNumber: 20,
        duration: "50 min",
      },
    ],
  },
  {
    slug: "isabella-reyes",
    name: "Isabella Reyes",
    role: "Diseñadora de moda y empresaria",
    photo: "https://picsum.photos/400/400?random=108",
    bio: [
      "Isabella presenta colecciones inspiradas en el Caribe en pasarelas de Miami y Ciudad de México.",
      "Compartió el reto de mantener raíces artesanales mientras se escala una marca global desde República Dominicana.",
    ],
    social: {
      instagram: "https://instagram.com",
      facebook: "https://facebook.com",
    },
    episodes: [
      {
        title: "Moda Caribeña con Raíces",
        guest: "Isabella Reyes",
        description:
          "La moda dominicana y su creciente presencia en las pasarelas internacionales.",
        thumbnail: "https://picsum.photos/800/450?random=0.epp8",
        slug: "moda-caribena-raices",
        episodeNumber: 17,
        duration: "44 min",
      },
      {
        title: "Arte y Cultura Dominicana",
        guest: "Lucía Fernández",
        description:
          "Un recorrido por las expresiones artísticas que definen la identidad cultural dominicana.",
        thumbnail: "https://picsum.photos/800/450?random=0.epp3",
        slug: "arte-cultura-dominicana",
        episodeNumber: 22,
        duration: "55 min",
      },
    ],
  },
  {
    slug: "andres-pena",
    name: "Dr. Andrés Peña",
    role: "Biólogo marino y consultor ambiental",
    photo: "https://picsum.photos/400/400?random=109",
    bio: [
      "El Dr. Peña estudia arrecifes y manglares de la costa este y asesora a hoteles en iniciativas de conservación.",
      "Su participación enfatizó la urgencia de proteger el agua y la biodiversidad que hacen único a Punta Cana.",
    ],
    social: {
      twitter: "https://twitter.com",
      youtube: "https://youtube.com",
    },
    episodes: [
      {
        title: "Medio Ambiente y Conciencia",
        guest: "Dr. Andrés Peña",
        description:
          "Los retos ambientales del Caribe y las iniciativas que están marcando la diferencia.",
        thumbnail: "https://picsum.photos/800/450?random=0.epp9",
        slug: "medio-ambiente-conciencia",
        episodeNumber: 16,
        duration: "51 min",
      },
      {
        title: "El Futuro del Turismo en Punta Cana",
        guest: "María Elena Rodríguez",
        description:
          "Una conversación profunda sobre el crecimiento turístico, la sostenibilidad y las oportunidades.",
        thumbnail: "https://picsum.photos/800/450?random=0.epp1",
        slug: "futuro-turismo-punta-cana",
        episodeNumber: 24,
        duration: "52 min",
      },
      {
        title: "Arte y Cultura Dominicana",
        guest: "Lucía Fernández",
        description:
          "Un recorrido por las expresiones artísticas que definen la identidad cultural dominicana.",
        thumbnail: "https://picsum.photos/800/450?random=0.epp3",
        slug: "arte-cultura-dominicana",
        episodeNumber: 22,
        duration: "55 min",
      },
    ],
  },
  {
    slug: "valentina-nunez",
    name: "Valentina Núñez",
    role: "Presentadora y productora de medios",
    photo: "https://picsum.photos/400/400?random=110",
    bio: [
      "Valentina ha conducido formatos de entrevistas y magazines en televisión nacional y plataformas digitales.",
      "Como invitada especial reflexionó sobre la evolución del talk show en español y el público caribeño.",
    ],
    social: {
      instagram: "https://instagram.com",
      twitter: "https://twitter.com",
      facebook: "https://facebook.com",
    },
    episodes: [
      {
        title: "Música que Mueve al Mundo",
        guest: "DJ Alejandro Cruz",
        description:
          "Desde el merengue hasta los ritmos urbanos, el impacto global de la música dominicana.",
        thumbnail: "https://picsum.photos/800/450?random=0.epp5",
        slug: "musica-mueve-mundo",
        episodeNumber: 20,
        duration: "50 min",
      },
      {
        title: "Emprendimiento Digital en el Caribe",
        guest: "Carlos Mendoza",
        description:
          "Exploramos las oportunidades del emprendimiento digital y cómo la tecnología está transformando los negocios.",
        thumbnail: "https://picsum.photos/800/450?random=0.epp2",
        slug: "emprendimiento-digital-caribe",
        episodeNumber: 23,
        duration: "48 min",
      },
    ],
  },
];

export function getGuestBySlug(slug: string): GuestRecord | undefined {
  return GUESTS.find((g) => g.slug === slug);
}
