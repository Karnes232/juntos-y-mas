import { defineQuery } from "next-sanity";

export const contactPageQuery = defineQuery(`
  *[_type == "contactPage"][0] {
    title,
    subtitle,
    email,
    phone,
    address,
    whatsapp,
    socialLinks[] {
      platform,
      url
    },
    formSubjects,
    mapEmbedUrl,
    seo {
      metaTitle,
      metaDescription,
      ogImage
    }
  }
`);
