import { defineQuery } from "next-sanity";

export const sponsorsPageQuery = defineQuery(`
  *[_type == "sponsorsPage"][0] {
    title,
    subtitle,
    heroImage,
    audienceStats[] {
      value,
      label
    },
    tiers[] {
      name,
      price,
      description,
      features,
      highlighted
    },
    sponsorLogos[] {
      name,
      logo,
      url
    },
    ctaTitle,
    ctaText,
    contactEmail,
    seo {
      metaTitle,
      metaDescription,
      ogImage
    }
  }
`);
