import type { Metadata } from "next";
import { Boldonse } from "next/font/google";
import Header from "@/src/components/header";
import "./globals.css";

const boldonse = Boldonse({
  variable: "--font-boldonse",
  weight: "400",
  subsets: ["latin"],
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
    <html lang="en" className={`${boldonse.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
      </body>
    </html>
  );
}
