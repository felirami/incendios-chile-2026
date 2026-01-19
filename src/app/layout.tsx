import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AlertaBanner from "@/components/AlertaBanner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Incendios Chile 2026 - Informacion en Tiempo Real",
  description: "Portal informativo sobre los incendios forestales en Chile durante enero de 2026. Noticias, mapa de focos activos, estadisticas y como ayudar.",
  keywords: ["incendios", "Chile", "Valparaiso", "2026", "forestales", "emergencia"],
  openGraph: {
    title: "Incendios Chile 2026",
    description: "Informacion en tiempo real sobre los incendios forestales en Chile",
    locale: "es_CL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AlertaBanner />
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
