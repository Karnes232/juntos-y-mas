import { defineQuery } from "next-sanity";

export const aboutPageQuery = defineQuery(`
  *[_type == "aboutPage"][0] {
    heroImage,
    title,
    subtitle,
    origin,
    mission,
    vision,
    hosts[] {
      name,
      role,
      label,
      photo,
      bio
    },
    hostsQuote,
    values[] {
      title,
      description,
      icon
    },
    topics,
    trailerVideoId,
    seo {
      metaTitle,
      metaDescription,
      ogImage
    }
  }
`);
