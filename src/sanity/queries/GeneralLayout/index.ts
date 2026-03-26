import { defineQuery } from "next-sanity";

export const siteSettingsQuery = defineQuery(`
  *[_type == "siteSettings"][0] {
    siteName,
    siteDescription,
    logo,
    contactEmail,
    contactPhone,
    contactAddress,
    whatsapp,
    socialLinks[] {
      platform,
      url
    },
    footerText,
    defaultSeo {
      metaTitle,
      metaDescription,
      ogImage
    }
  }
`);
