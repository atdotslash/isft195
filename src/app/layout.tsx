import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.baseUrl),
  title: {
    default: `${siteConfig.shortName} | ${siteConfig.name}`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: "Portal Web Institucional del Instituto Superior de Formación Técnica N.º 195 (Lima, Zárate, BA; CUE 0622098). Formación técnica superior pública y gratuita.",
  keywords: [
    "ISFT 195",
    "ISFT N° 195",
    "Instituto Superior de Formación Técnica 195",
    "Lima Zárate",
    "Educación Superior Técnica",
    "Tecnicaturas Superiores",
    "Seguridad e Higiene en el Trabajo",
    "Análisis de Sistemas",
    "Mantenimiento Industrial",
    "Logística",
    "Provincia de Buenos Aires",
    "CUE 0622098"
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.jurisdiction,
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: siteConfig.baseUrl,
    title: `${siteConfig.shortName} — Portal Web Institucional`,
    description: "Formación técnica superior de excelencia para los desafíos productivos y tecnológicos en Lima y el Partido de Zárate.",
    siteName: siteConfig.name,
    images: [
      {
        url: "/images/hero-campus-placeholder.jpg",
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.shortName} — Portal Institucional`,
    description: "Educación Técnica Superior Pública en Lima, Zárate. CUE 0622098.",
    images: ["/images/hero-campus-placeholder.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "name": siteConfig.name,
    "alternateName": siteConfig.shortName,
    "url": siteConfig.baseUrl,
    "logo": `${siteConfig.baseUrl}${siteConfig.branding.logoPath}`,
    "identifier": siteConfig.cue,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": siteConfig.location.city,
      "addressRegion": siteConfig.location.province,
      "addressCountry": siteConfig.location.country
    },
    "description": "Instituto Superior de Formación Técnica N.º 195. Educación superior técnica pública en Lima, Zárate.",
  };

  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable} antialiased scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
