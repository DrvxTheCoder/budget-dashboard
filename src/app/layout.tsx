import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Budget Prévisionnel Pédagogique - Dashboard",
  description: "Tableau de bord analytique des dépenses par programme",
  keywords: ["budget", "pédagogie", "dashboard", "analyse"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
