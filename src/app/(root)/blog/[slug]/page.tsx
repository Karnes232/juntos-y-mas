import type { Metadata } from "next";
import { notFound } from "next/navigation";
import IndividualBlogPost from "@/components/BlogPage/IndividualBlogPost";
import { getPostBySlug, getRelatedBlogPosts } from "@/data/blogPosts";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return {
      title: "Artículo no encontrado",
      description: "El artículo solicitado no existe o fue movido.",
    };
  }
  return {
    title: post.title,
    description: post.metaDescription,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const relatedPosts = getRelatedBlogPosts(slug);

  return (
    <IndividualBlogPost post={post} relatedPosts={relatedPosts} />
  );
}
