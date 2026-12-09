import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource/baloo-2/600.css";
import "@fontsource/baloo-2/700.css";
import "@fontsource/baloo-2/800.css";
import "@fontsource/anton/400.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "../globals.css";
import JsonLd from "@/components/JsonLd";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import ConsentGate from "@/components/ConsentGate";
import CookieBanner from "@/components/CookieBanner";
import { SITE_URL, INSTAGRAM_URL } from "@/lib/constants";

// Layout raíz propio con lang="en" — ver el comentario equivalente en
// aplicaciones/layout.tsx (misma razón: árbol de metadata y <html>
// separado, nada de Header/Footer de (site)). Hoy solo vive
// /en/applications debajo de este layout, pero se deja en /en (no en
// /en/applications/layout.tsx) por si en el futuro se agrega más
// contenido en inglés fuera de esta guía.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Customization technique guide — Vibra Sagrada",
    template: "%s — Vibra Sagrada",
  },
  description:
    "Full guide to Vibra Sagrada and Barks & Paws' customization techniques: sublimation, screen printing, heat transfer vinyl, DTF, UV DTF, puff vinyl, embroidery, and artistic interventions, explained by product.",
  openGraph: {
    type: "website",
    siteName: "Vibra Sagrada",
    locale: "en_US",
    url: "/en/applications",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Vibra Sagrada — Customization technique guide",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#00a7df",
};

const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": ["OnlineStore", "Organization"],
  name: "Vibra Sagrada",
  url: SITE_URL,
  logo: `${SITE_URL}/brand/logo.png`,
  image: `${SITE_URL}/og-image.png`,
  sameAs: [INSTAGRAM_URL],
  knowsAbout: [
    "Custom tote bags",
    "Custom t-shirts",
    "Original made-to-order design",
    "Custom gifts",
  ],
};

export default function EnLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-brand-cream">
        <JsonLd data={ORGANIZATION_JSON_LD} />
        <ConsentGate>
          <GoogleAnalytics />
        </ConsentGate>
        {children}
        <CookieBanner locale="en" />
      </body>
    </html>
  );
}
