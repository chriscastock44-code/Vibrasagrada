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
import { CartProvider } from "@/components/CartContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import ConsentGate from "@/components/ConsentGate";
import CookieBanner from "@/components/CookieBanner";
import { SITE_URL, INSTAGRAM_URL } from "@/lib/constants";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Vibra Sagrada — Totes y playeras personalizados",
    template: "%s — Vibra Sagrada",
  },
  description:
    "Vibra Sagrada: totes y playeras 100% personalizados, con diseño a tu medida, hechos con alma y una razón de ser. Tienda en línea con envíos en México.",
  keywords: [
    "totes personalizados",
    "playeras personalizadas",
    "productos personalizados México",
    "regalos personalizados",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Vibra Sagrada",
    locale: "es_MX",
    url: "/",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Vibra Sagrada — Totes y playeras personalizados",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.png"],
  },
};

// themeColor va en su propio export "viewport" (no en "metadata") desde
// Next 14 — usa el azul de marca (el mismo del ícono/logo) para que la
// barra del navegador en móvil combine con la marca en vez de quedar
// genérica.
export const viewport: Viewport = {
  themeColor: "#00a7df",
};

// Organization + OnlineStore en un solo nodo JSON-LD (schema.org permite
// varios @type) — le da a buscadores y a crawlers de IA una fuente
// directa y sin ambigüedad de quién es la marca, que es una tienda en
// línea, y QUÉ vende (knowsAbout), en vez de que tengan que inferirlo del
// texto suelto de cada página. Vive en el layout raíz porque aplica a todo
// el sitio de Vibra Sagrada (Barks & Paws tiene el suyo propio, es una
// entidad aparte con su propio layout).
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

const WEBSITE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Vibra Sagrada",
  url: SITE_URL,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <JsonLd data={ORGANIZATION_JSON_LD} />
        <JsonLd data={WEBSITE_JSON_LD} />
        <ConsentGate>
          <GoogleAnalytics />
        </ConsentGate>
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
        <CookieBanner locale="es" />
      </body>
    </html>
  );
}
