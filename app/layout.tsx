import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Fournée — vos avis Google en un coup d'œil",
  description:
    "Déposez l'export Google Takeout de votre fiche Google Business et obtenez aussitôt vos indicateurs d'avis clients.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={inter.variable}>
      {/* Des extensions de navigateur (ColorZilla, Grammarly…) injectent des
          attributs sur <body> avant l'hydratation. suppressHydrationWarning
          neutralise l'avertissement sur ce seul élément, sans masquer les enfants. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
