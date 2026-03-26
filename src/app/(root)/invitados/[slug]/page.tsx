import { notFound } from "next/navigation";
import IndividualGuestPage from "@/components/GuestsPage/IndividualGuestPage";
import { getGuestBySlug } from "@/components/GuestsPage/guestsData";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guest = getGuestBySlug(slug);
  if (!guest) {
    return {
      title: "Invitado no encontrado",
      description:
        "No encontramos este perfil de invitado en Juntos y Más. Explora nuestra lista de personalidades desde Punta Cana.",
    };
  }
  return {
    title: guest.name,
    description: `Conoce a ${guest.name}, ${guest.role}. Entrevistas y episodios en Juntos y Más, el talk show desde Punta Cana.`,
  };
}

export default async function GuestSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guest = getGuestBySlug(slug);
  if (!guest) notFound();
  return <IndividualGuestPage guest={guest} />;
}
