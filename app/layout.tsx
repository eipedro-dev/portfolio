import type { Metadata } from "next";
import localFont from "next/font/local";
import Header from "@/src/components/Layout/header";
import Intro from "@/src/components/Layout/intro";
import PageTransition from "@/src/components/Layout/page-transition";
import { introScript } from "@/src/lib/intro";
import "./globals.css";

const neueHaas = localFont({
  variable: "--font-neue-haas",
  src: [
    {
      path: "../public/fonts/NeueHaasDisplayLight.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/NeueHaasDisplayRoman.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/NeueHaasDisplayMedium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/NeueHaasDisplayBold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
});

export const metadata: Metadata = {
  title: "Pedro H — Desenvolvedor Front-end",
  description:
    "Portfólio de Pedro Henrique, desenvolvedor front-end. Sites, landing pages e aplicações web com design limpo e código eficiente.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: o script abaixo marca o <html> antes do React
    <html
      lang="pt-BR"
      className={`${neueHaas.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <Intro />
        <PageTransition />
      </body>
    </html>
  );
}
