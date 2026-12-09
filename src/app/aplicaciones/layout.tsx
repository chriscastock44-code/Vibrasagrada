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

// Layout raíz propio (su propio <html>), igual que /admin, /catalogo y
// /barks-and-paws — esta guía no comparte árbol de metadata ni de
// navegación con (site): no lleva el Header/Footer de la tienda
// (CartProvider, carrito, carrusel de Instagram), porque no es una página
// de venta sino la guía de SEO/AI-crawlers de técnicas de personalización.
// No está enlazada desde ningún menú del sitio a propósito: se descubre
// por sitemap.xml, llms.txt y los links internos de este mismo árbol.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Guía de técnicas de personalización — Vibra Sagrada",
    template: "%s — Vibra Sagrada",
  },
  description:
    "Guía completa de técnicas de personalización de Vibra Sagrada y Barks & Paws: sublimado, estampado, vinil textil, DTF, DTF UV, vinil puff, bordado e intervenciones artísticas, explicadas por producto.",
  openGraph: {
    type: "website",
    siteName: "Vibra Sagrada",
    locale: "es_MX",
    url: "/aplicaciones",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Vibra Sagrada — Guía de técnicas de personalización",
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

// Mismo Organization + WebSite que (site)/layout.tsx: un crawler que
// llegue directo a una de estas 19 páginas (sin pasar antes por el home)
// necesita la misma identificación de marca, no solo las páginas que sí
// están en el menú.
const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": ["OnlineStore", "Organization"],
  name: "Vibra Sagrada",
  url: SITE_URL,
  logo: `${SITE_URL}/brand/logo.png`,
  image: `${SITE_URL}/og-image.png`,
  sameAs: [INSTAGRAM_URL],
  knowsAbout: [
    "Totes personalizados",
    "Playeras personalizadas",
    "Diseño autoral hecho a pedido",
    "Regalos personalizados",
  ],
};

// El header y el footer de esta guía (AppHeader/AppFooter) NO viven aquí a
// propósito: el footer necesita saber la URL exacta de la contraparte en el
// otro idioma (el hub en la página hub, el combo específico en una página
// de detalle), y ese dato solo lo tiene cada page.tsx. Por eso cada página
// se envuelve en <AppPageShell> en vez de que el layout imponga un shell
// fijo — ver ese componente.
export default function AplicacionesLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-brand-cream">
        <JsonLd data={ORGANIZATION_JSON_LD} />
        <ConsentGate>
          <GoogleAnalytics />
        </ConsentGate>
        {children}
        <CookieBanner locale="es" />
      </body>
    </html>
  );
}
