import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource/baloo-2/600.css";
import "@fontsource/baloo-2/700.css";
import "@fontsource/baloo-2/800.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "../globals.css";
import { CartProvider } from "@/components/CartContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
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
  openGraph: {
    type: "website",
    siteName: "Vibra Sagrada",
    locale: "es_MX",
  },
};

// Organization + WebSite en formato JSON-LD: le da a buscadores y a
// crawlers de IA una fuente directa y sin ambigüedad de quién es la marca,
// qué vende y dónde seguirla — en vez de que tengan que inferirlo del
// texto suelto de cada página. Vive en el layout raíz porque aplica a todo
// el sitio de Vibra Sagrada (Barks & Paws tiene el suyo propio, es una
// entidad aparte con su propio layout).
const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Vibra Sagrada",
  url: SITE_URL,
  logo: `${SITE_URL}/brand/logo.png`,
  sameAs: [INSTAGRAM_URL],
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
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
