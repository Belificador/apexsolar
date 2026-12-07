import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Apex Solar — Configura tu sistema solar y ahorra hasta 80 %",
  description:
    "Configura tu sistema solar, estima el ahorro, revisa el financiamiento con Cashea y rastrea tu proyecto. Apex Solar: energía fotovoltaica en Venezuela. Proyecto demo de SA Studio.",
  openGraph: {
    title: "Apex Solar — Configura tu sistema solar y ahorra hasta 80 %",
    description:
      "Configurador solar, ahorro estimado, Cashea y rastreo de proyecto. Proyecto demo de SA Studio.",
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
    <html lang="es" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("apex-theme");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d);document.documentElement.style.colorScheme=d?"dark":"light";}catch(e){}})();`,
          }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
