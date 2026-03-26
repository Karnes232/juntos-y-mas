import { defineQuery } from "next-sanity";

export const seoByTypeQuery = defineQuery(`
  *[_type == $type][0].seo {
    metaTitle,
    metaDescription,
    ogImage
  }
`);

export const seoBySlugQuery = defineQuery(`
  *[_type == $type && slug.current == $slug][0].seo {
    metaTitle,
    metaDescription,
    ogImage
  }
`);
