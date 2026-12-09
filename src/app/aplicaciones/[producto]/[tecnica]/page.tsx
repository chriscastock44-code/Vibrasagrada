import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AppPageShell from "@/components/applications/AppPageShell";
import ComboLanding from "@/components/applications/ComboLanding";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/constants";
import {
  getAllComboParams,
  getComboBySlug,
  getComboUrls,
} from "@/lib/applicationLandings";

// Set fijo de 19 combos válidos (ver src/lib/applicationLandings.ts):
// dynamicParams=false hace que cualquier otra combinación producto/técnica
// que no esté en esta lista devuelva 404 en vez de intentar renderizarse
// (por ejemplo /aplicaciones/tazas/bordado, que no es un combo real).
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllComboParams("es").map(({ productSlug, techniqueSlug }) => ({
    producto: productSlug,
    tecnica: techniqueSlug,
  }));
}

type Params = Promise<{ producto: string; tecnica: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { producto, tecnica } = await params;
  const match = getComboBySlug("es", producto, tecnica);
  if (!match) return {};
  const { product, technique, combo } = match;
  const urls = getComboUrls(product.key, technique.key);
  const copy = combo.es;

  return {
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical: urls.es,
      languages: { es: urls.es, en: urls.en, "x-default": urls.es },
    },
    // openGraph completo (no solo "url"): el merge de Next no es profundo,
    // así que repetir type/siteName/locale es necesario para no perder lo
    // heredado del layout — ver el comentario largo en
    // tienda/[slug]/page.tsx para el detalle completo de este patrón.
    openGraph: {
      type: "website",
      siteName: "Vibra Sagrada",
      locale: "es_MX",
      title: copy.title,
      description: copy.description,
      url: urls.es,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: copy.h1 }],
    },
  };
}

export default async function ComboPage({ params }: { params: Params }) {
  const { producto, tecnica } = await params;
  const match = getComboBySlug("es", producto, tecnica);
  if (!match) notFound();
  const { product, technique, combo } = match;
  const urls = getComboUrls(product.key, technique.key);
  const copy = combo.es;

  const FAQ_JSON_LD = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: copy.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  const SERVICE_JSON_LD = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: `${technique.es.name} en ${product.es.name.toLowerCase()}`,
    name: copy.title,
    description: copy.description,
    url: `${SITE_URL}${urls.es}`,
    provider: {
      "@type": "Organization",
      name: product.brand,
      url: `${SITE_URL}${product.brandPath}`,
    },
    areaServed: "MX",
  };

  return (
    <AppPageShell locale="es" alternateHref={urls.en}>
      <JsonLd data={SERVICE_JSON_LD} />
      <JsonLd data={FAQ_JSON_LD} />
      <ComboLanding locale="es" product={product} technique={technique} combo={combo} />
    </AppPageShell>
  );
}
