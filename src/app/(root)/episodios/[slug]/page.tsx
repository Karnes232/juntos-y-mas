import IndividualEpisodePage from "@/components/EpisodesPage/IndividualEpisodePage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const title = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  return {
    title,
    description: `Mira el episodio completo: ${title} - Juntos y Más desde Punta Cana.`,
  };
}

export default async function EpisodeSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <IndividualEpisodePage slug={slug} />;
}
