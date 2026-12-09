import type { Metadata } from "next";
import AppPageShell from "@/components/applications/AppPageShell";
import SublimadoVsDtfGuide from "@/components/applications/SublimadoVsDtfGuide";
import JsonLd from "@/components/JsonLd";

const TITLE = "Sublimado vs DTF: ¿cuál elegir para tu playera o tote?";
const DESCRIPTION =
  "Comparación directa entre sublimado y DTF para playeras y totes personalizados: qué tela acepta cada una, colores oscuros, durabilidad y cuál conviene según tu diseño.";

// Un solo segmento (no /aplicaciones/[algo]/[algo]) para no chocar con la
// ruta dinámica de combos producto×técnica, que exige exactamente 2
// segmentos después de /aplicaciones y tiene dynamicParams=false.
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/aplicaciones/guia-sublimado-vs-dtf",
    languages: {
      es: "/aplicaciones/guia-sublimado-vs-dtf",
      en: "/en/applications/guide-sublimation-vs-dtf",
      "x-default": "/aplicaciones/guia-sublimado-vs-dtf",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Vibra Sagrada",
    locale: "es_MX",
    title: TITLE,
    description: DESCRIPTION,
    url: "/aplicaciones/guia-sublimado-vs-dtf",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: TITLE }],
  },
};

const FAQS = [
  {
    q: "¿Cuál se ve mejor en una playera o tote de color oscuro?",
    a: "DTF. El sublimado funciona mejor sobre telas claras porque la tinta es translúcida y necesita una base clara para que el color se vea fiel; sobre un fondo oscuro se ve lavado.",
  },
  {
    q: "¿Puedo pedir una sola pieza con cualquiera de las dos?",
    a: "Sí — ninguna de las dos tiene mínimo de producción, a diferencia del estampado, que rinde mejor en cantidad.",
  },
  {
    q: "¿Cuál aguanta más lavadas?",
    a: "Ambas aguantan lavado normal sin agrietarse ni despegarse, lavando la prenda al revés. La diferencia entre las dos no está en la durabilidad, sino en qué tela y qué color acepta cada una.",
  },
  {
    q: "¿Cómo pido mi pieza?",
    a: "Escríbenos por WhatsApp con tu diseño o idea y la tela/color de tu playera o tote — te confirmamos qué técnica te conviene, tiempo y precio antes de producir.",
  },
];

export default function SublimadoVsDtfPage() {
  const FAQ_JSON_LD = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <AppPageShell locale="es" alternateHref="/en/applications/guide-sublimation-vs-dtf">
      <JsonLd data={FAQ_JSON_LD} />
      <SublimadoVsDtfGuide locale="es" />
    </AppPageShell>
  );
}
