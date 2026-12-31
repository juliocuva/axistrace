import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  metadataBase: new URL("https://axistrace.app"),
  title: "AxisTrace | Georreferenciación & Cumplimiento EUDR (UID)",
  description: "Infraestructura digital de georreferenciación terrestre y debida diligencia ambiental bajo el Reglamento (UE) 2023/1115 (EUDR). Polígonos RFC 7946, cruce satelital post-2020 y sello SHA-256.",
  applicationName: "AxisTrace",
  authors: [{ name: "AxisTrace Team", url: "https://axistrace.app" }],
  generator: "Next.js",
  keywords: [
    "EUDR",
    "Reglamento UE 2023/1115",
    "TRACES NT",
    "Caminata Digital",
    "Georreferenciación",
    "GeoJSON RFC 7946",
    "Café",
    "Cacao",
    "Palma de Aceite",
    "Ganadería Bovina",
    "Trazabilidad Primera Milla",
    "Global Forest Watch",
    "Debida Diligencia",
    "EUDR GeoJSON",
    "EU Deforestation Regulation",
    "TRACES NT polygon",
    "EUDR exporter compliance",
    "EUDR importer due diligence",
    "Coffee EUDR geolocation",
    "Cocoa EUDR geolocation"
  ],
  manifest: "/manifest.json",
  icons: {
    icon: "/logo-axistrace-03.svg",
    apple: "/logo-axistrace-03.svg"
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    alternateLocale: ["en_US"],
    url: "https://axistrace.app",
    title: "AxisTrace | Georreferenciación & Cumplimiento EUDR (UID)",
    description: "Infraestructura digital de georreferenciación terrestre y debida diligencia ambiental bajo el Reglamento (UE) 2023/1115 (EUDR).",
    siteName: "AxisTrace",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "AxisTrace - Infraestructura Digital EUDR",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AxisTrace | Georreferenciación & Cumplimiento EUDR",
    description: "Georreferenciación de primera milla y verificación de deforestación para exportación bajo Reglamento (UE) 2023/1115.",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0C3C60"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="es" suppressHydrationWarning>
      <body className="min-h-screen bg-[#061826] text-[#FAF2CA] antialiased selection:bg-[#83DF9C] selection:text-[#0C3C60]">
        <JsonLd />
        {children}
        <Analytics />
        {gaId && (
          <>
            <Script
              src={
                gaId.startsWith("GTM-")
                  ? `https://www.googletagmanager.com/gtm.js?id=${gaId}`
                  : `https://www.googletagmanager.com/gtag/js?id=${gaId}`
              }
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {gaId.startsWith("GTM-")
                ? `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                `
                : `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${gaId}');
                `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
