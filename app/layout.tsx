import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CONFIG, SEO } from "@/data/content";

// Tipografía Inter
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  display: "swap",
});

// SEO Metadata
export const metadata: Metadata = {
  metadataBase: new URL(CONFIG.web),
  title: SEO.titulo,
  description: SEO.descripcion,
  keywords: SEO.palabrasClave,
  authors: [{ name: CONFIG.nombre }],
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: CONFIG.web,
    siteName: CONFIG.nombre,
    title: SEO.titulo,
    description: SEO.descripcion,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: CONFIG.nombre,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO.titulo,
    description: SEO.descripcion,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: CONFIG.web,
  },
};

// Schema.org para Google
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: CONFIG.nombre,
      description: SEO.descripcion,
      url: CONFIG.web,
      logo: `${CONFIG.web}/logo.png`,
      contactPoint: {
        "@type": "ContactPoint",
        email: CONFIG.email,
        contactType: "sales",
        availableLanguage: "Spanish",
      },
    },
    {
      "@type": "WebSite",
      url: CONFIG.web,
      name: CONFIG.nombre,
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#FFFFFF" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
