import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MOC Corporativo — Outsourcing de Ativos de TI",
  description:
    "Locação corporativa de notebooks, smartphones, tablets, impressoras, multifuncionais, scanners, coletores, telas interativas, lousas digitais e totens.",
  openGraph: {
    title: "MOC Corporativo — Outsourcing de Ativos de TI",
    description:
      "Locação corporativa de notebooks, smartphones, tablets, impressoras, multifuncionais, scanners, coletores, telas interativas, lousas digitais e totens.",
    type: "website",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "MOC Corporativo — Outsourcing de Ativos de TI",
    description:
      "Locação corporativa de notebooks, smartphones, tablets, impressoras, multifuncionais, scanners, coletores, telas interativas, lousas digitais e totens.",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
