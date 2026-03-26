import type { Metadata } from "next";
import BlogPageContent from "@/components/BlogPage/BlogPageContent";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Artículos, historias y reflexiones desde Punta Cana. Notas detrás del programa Juntos y Más.",
};

export default function BlogPage() {
  return <BlogPageContent />;
}
