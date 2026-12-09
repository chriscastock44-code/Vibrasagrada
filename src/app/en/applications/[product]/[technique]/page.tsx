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

// Ver el comentario equivalente en la ruta ES
// (aplicaciones/[producto]/[tecnica]/page.tsx): mismo set fijo de 19
// combos válidos, dynamicParams=false para que cualquier otra combinación
// devuelva 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllComboParams("en").map(({ productSlug, techniqueSlug }) => ({
    product: productSlug,
    technique: techniqueSlug,
  }));
}

type Params = Promise<{ product: string; technique: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { product: productSlug, technique: techniqueSlug } = await params;
  const match = getComboBySlug("en", productSlug, techniqueSlug);
  if (!match) return {};
  const { product, technique, combo } = match;
  const urls = getComboUrls(product.key, technique.key);
  const copy = combo.en;

  return {
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical: urls.en,
      languages: { es: urls.es, en: urls.en, "x-default": urls.es },
    },
    openGraph: {
      type: "website",
      siteName: "Vibra Sagrada",
      locale: "en_US",
      title: copy.title,
      description: copy.description,
      url: urls.en,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: copy.h1 }],
    },
  };
}

export default async function ComboPage({ params }: { params: Params }) {
  const { product: productSlug, technique: techniqueSlug } = await params;
  const match = getComboBySlug("en", productSlug, techniqueSlug);
  if (!match) notFound();
  const { product, technique, combo } = match;
  const urls = getComboUrls(product.key, technique.key);
  const copy = combo.en;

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
    serviceType: `${technique.en.name} on ${product.en.name.toLowerCase()}`,
    name: copy.title,
    description: copy.description,
    url: `${SITE_URL}${urls.en}`,
    provider: {
      "@type": "Organization",
      name: product.brand,
      url: `${SITE_URL}${product.brandPath}`,
    },
    areaServed: "MX",
  };

  return (
    <AppPageShell locale="en" alternateHref={urls.es}>
      <JsonLd data={SERVICE_JSON_LD} />
      <JsonLd data={FAQ_JSON_LD} />
      <ComboLanding locale="en" product={product} technique={technique} combo={combo} />
    </AppPageShell>
  );
}
