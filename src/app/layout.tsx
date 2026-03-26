import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Juntos y Más | Desde Punta Cana",
    template: "%s | Juntos y Más",
  },
  description:
    "Un programa de entrevistas vibrante y elegante desde Punta Cana. Conversaciones que inspiran, entretienen y conectan.",
  keywords: [
    "talk show",
    "Punta Cana",
    "entrevistas",
    "televisión",
    "podcast",
    "cultura",
    "entretenimiento",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
