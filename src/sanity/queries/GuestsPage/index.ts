import { defineQuery } from "next-sanity";

export const allGuestsQuery = defineQuery(`
  *[_type == "guest"] | order(name asc) {
    _id,
    name,
    "slug": slug.current,
    role,
    photo,
    bio,
    featured
  }
`);

export const featuredGuestsQuery = defineQuery(`
  *[_type == "guest" && featured == true] | order(name asc) {
    _id,
    name,
    "slug": slug.current,
    role,
    photo
  }
`);

export const guestBySlugQuery = defineQuery(`
  *[_type == "guest" && slug.current == $slug][0] {
    _id,
    name,
    "slug": slug.current,
    role,
    photo,
    bio,
    fullBio,
    socialLinks[] {
      platform,
      url
    },
    "episodes": *[_type == "episode" && references(^._id)] | order(episodeNumber desc) {
      _id,
      title,
      "slug": slug.current,
      episodeNumber,
      description,
      thumbnail,
      duration,
      "guestName": guest->name
    },
    seo {
      metaTitle,
      metaDescription,
      ogImage
    }
  }
`);

export const guestSlugsQuery = defineQuery(`
  *[_type == "guest" && defined(slug.current)] {
    "slug": slug.current
  }
`);
