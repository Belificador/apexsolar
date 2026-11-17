import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import SunClickEffect from "@/components/motion/SunClickEffect";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Apex Solar — Energía solar con hasta 80 % de ahorro",
  description:
    "Solicita tu pre-evaluación gratuita de paneles solares. Ahorro de hasta el 80 % en electricidad, respaldo energético y 25 años de garantía. Proyecto demo de SA Studio.",
  openGraph: {
    title: "Apex Solar — Energía solar con hasta 80 % de ahorro",
    description:
      "Pre-evaluación gratuita de paneles solares: ahorro, respaldo energético y 25 años de garantía. Proyecto demo de SA Studio.",
    type: "website",
    locale: "es",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <SunClickEffect />
        {children}
      </body>
    </html>
  );
}
