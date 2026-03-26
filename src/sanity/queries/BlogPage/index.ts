import { defineQuery } from "next-sanity";

export const allBlogPostsQuery = defineQuery(`
  *[_type == "blogPost"] | order(publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    category,
    excerpt,
    thumbnail,
    publishedAt
  }
`);

export const blogPostsByCategoryQuery = defineQuery(`
  *[_type == "blogPost" && category == $category] | order(publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    category,
    excerpt,
    thumbnail,
    publishedAt
  }
`);

export const latestBlogPostsQuery = defineQuery(`
  *[_type == "blogPost"] | order(publishedAt desc) [0...3] {
    _id,
    title,
    "slug": slug.current,
    category,
    excerpt,
    thumbnail,
    publishedAt
  }
`);

export const blogPostBySlugQuery = defineQuery(`
  *[_type == "blogPost" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    category,
    excerpt,
    thumbnail,
    publishedAt,
    content,
    "relatedEpisode": relatedEpisode-> {
      _id,
      title,
      "slug": slug.current,
      episodeNumber,
      thumbnail
    },
    seo {
      metaTitle,
      metaDescription,
      ogImage
    }
  }
`);

export const relatedBlogPostsQuery = defineQuery(`
  *[_type == "blogPost" && slug.current != $currentSlug && category == $category] | order(publishedAt desc) [0...3] {
    _id,
    title,
    "slug": slug.current,
    category,
    excerpt,
    thumbnail,
    publishedAt
  }
`);

export const blogPostSlugsQuery = defineQuery(`
  *[_type == "blogPost" && defined(slug.current)] {
    "slug": slug.current
  }
`);
