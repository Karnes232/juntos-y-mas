import { defineQuery } from "next-sanity";

export const privacyPolicyQuery = defineQuery(`
  *[_type == "privacyPolicy"][0] {
    title,
    lastUpdated,
    content,
    seo {
      metaTitle,
      metaDescription,
      ogImage
    }
  }
`);

export const termsOfServiceQuery = defineQuery(`
  *[_type == "termsOfService"][0] {
    title,
    lastUpdated,
    content,
    seo {
      metaTitle,
      metaDescription,
      ogImage
    }
  }
`);
