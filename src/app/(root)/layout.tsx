import type { Metadata } from "next";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "Juntos y Más | Desde Punta Cana",
    template: "%s | Juntos y Más",
  },
  description:
    "Un programa de entrevistas vibrante y elegante desde Punta Cana. Conversaciones que inspiran, entretienen y conectan.",
};

export default function RootGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="h-full antialiased bg-dark">
      <body className="min-h-full flex flex-col bg-dark text-white">
        <Header />
        <main className="flex-1 bg-dark">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
