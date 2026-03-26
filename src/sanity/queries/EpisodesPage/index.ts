import { defineQuery } from "next-sanity";

export const allEpisodesQuery = defineQuery(`
  *[_type == "episode"] | order(episodeNumber desc) {
    _id,
    title,
    "slug": slug.current,
    episodeNumber,
    description,
    thumbnail,
    videoUrl,
    duration,
    publishedAt,
    tags,
    "guestName": guest->name,
    "guestSlug": guest->slug.current
  }
`);

export const latestEpisodesQuery = defineQuery(`
  *[_type == "episode"] | order(episodeNumber desc) [0...6] {
    _id,
    title,
    "slug": slug.current,
    episodeNumber,
    description,
    thumbnail,
    duration,
    "guestName": guest->name
  }
`);

export const featuredEpisodeQuery = defineQuery(`
  *[_type == "episode"] | order(episodeNumber desc) [0] {
    _id,
    title,
    "slug": slug.current,
    episodeNumber,
    description,
    thumbnail,
    videoUrl,
    duration,
    publishedAt,
    tags,
    keyPoints,
    content,
    "guestName": guest->name,
    "guestSlug": guest->slug.current,
    "guestRole": guest->role,
    "guestPhoto": guest->photo
  }
`);

export const episodeBySlugQuery = defineQuery(`
  *[_type == "episode" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    episodeNumber,
    description,
    thumbnail,
    videoUrl,
    duration,
    publishedAt,
    tags,
    keyPoints,
    content,
    "guest": guest-> {
      _id,
      name,
      "slug": slug.current,
      role,
      photo,
      bio
    },
    relatedEpisodes[]-> {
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

export const episodeSlugsQuery = defineQuery(`
  *[_type == "episode" && defined(slug.current)] {
    "slug": slug.current
  }
`);
