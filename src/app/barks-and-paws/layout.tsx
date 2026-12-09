import type { Metadata, Viewport } from "next";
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
import BpFooter from "@/components/BpFooter";
import JsonLd from "@/components/JsonLd";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import ConsentGate from "@/components/ConsentGate";
import CookieBanner from "@/components/CookieBanner";
import { SITE_URL, BP_INSTAGRAM_URL } from "@/lib/constants";

// metadataBase vive aquí (en vez de heredarlo de (site)/layout.tsx) porque
// este es un root layout aparte con su propio <html> — no comparte árbol
// de metadata con el grupo (site). Sin esto, las URLs relativas de
// Open Graph de esta página resolverían mal.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/barks-and-paws" },
  openGraph: {
    type: "website",
    siteName: "Barks & Paws",
    locale: "es_MX",
    url: "/barks-and-paws",
    images: [
      {
        url: "/brand/barks-and-paws-og-image.png",
        width: 1200,
        height: 630,
        alt: "Barks & Paws — Accesorios personalizados para mascotas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/brand/barks-and-paws-og-image.png"],
  },
};

// themeColor propio (indigo de marca Barks & Paws, no el azul de Vibra
// Sagrada) — ver el comentario equivalente en (site)/layout.tsx.
export const viewport: Viewport = {
  themeColor: "#4840cb",
};

// Barks & Paws como Organization aparte (marca hija de Vibra Sagrada) para
// que un crawler de IA que solo lea esta landing entienda de inmediato
// quién es, qué vende y a quién pertenece, sin tener que cruzarlo con el
// JSON-LD del sitio principal.
const BP_ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": ["OnlineStore", "Organization"],
  name: "Barks & Paws",
  url: `${SITE_URL}/barks-and-paws`,
  logo: `${SITE_URL}/brand/barks-and-paws-logo.png`,
  image: `${SITE_URL}/brand/barks-and-paws-og-image.png`,
  sameAs: [BP_INSTAGRAM_URL],
  knowsAbout: [
    "Tags personalizados para perro",
    "Bandanas personalizadas para mascotas",
    "Collares personalizados para perro",
    "Totes con diseño de mascota",
    "Tazas personalizadas",
    "Playeras personalizadas para mascotas y humanos",
  ],
  parentOrganization: {
    "@type": "Organization",
    name: "Vibra Sagrada",
    url: SITE_URL,
  },
};

// Layout raíz propio (con su <html>/<body>), fuera del grupo de rutas
// (site) — igual que /admin tiene el suyo — para poder darle a esta landing
// su propio footer (BpFooter) en vez del Footer de Vibra Sagrada (que trae
// el carrusel "Síguenos en Instagram" de Vibra Sagrada, que aquí no
// corresponde). El Header sí se reutiliza tal cual del resto del sitio, y
// por eso sigue haciendo falta el CartProvider (el Header lee el conteo del
// carrito para el link "Carrito").
export default function BarksAndPawsLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <JsonLd data={BP_ORGANIZATION_JSON_LD} />
        <ConsentGate>
          <GoogleAnalytics />
        </ConsentGate>
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <BpFooter />
        </CartProvider>
        <CookieBanner locale="es" />
      </body>
    </html>
  );
}
