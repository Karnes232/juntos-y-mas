import { defineQuery } from "next-sanity";

export const homePageQuery = defineQuery(`
  *[_type == "homePage"][0] {
    heroTitle,
    heroSubtitle,
    heroBadge,
    heroImage,
    "featuredEpisode": featuredEpisode-> {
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
      "guestName": guest->name,
      "guestRole": guest->role,
      "guestPhoto": guest->photo
    },
    aboutPreviewTitle,
    aboutPreviewText,
    aboutPreviewImage,
    aboutPreviewSecondImage,
    stats[] {
      value,
      label,
      icon
    },
    sponsorTitle,
    sponsorSubtitle,
    newsletterTitle,
    newsletterSubtitle,
    clips[] {
      title,
      guestName,
      videoUrl,
      thumbnail
    },
    seo {
      metaTitle,
      metaDescription,
      ogImage
    }
  }
`);
