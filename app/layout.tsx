import type { Metadata } from "next";
import localFont from "next/font/local";
import Header from "@/src/components/Layout/header";
import PageTransition from "@/src/components/Layout/page-transition";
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
      path: "../public/fonts/NeueHaasDisplayLightItalic.woff2",
      weight: "300",
      style: "italic",
    },
    {
      path: "../public/fonts/NeueHaasDisplayRoman.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/NeueHaasDisplayRomanItalic.woff2",
      weight: "400",
      style: "italic",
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
  title: "Pero H — Web Developer",
  description:
    "We craft digital experiences for brands ready to dominate their category online.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-Br" className={`${neueHaas.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <PageTransition />
      </body>
    </html>
  );
}
