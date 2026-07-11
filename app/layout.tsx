import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
