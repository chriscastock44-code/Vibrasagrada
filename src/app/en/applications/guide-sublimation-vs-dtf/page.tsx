import type { Metadata } from "next";
import AppPageShell from "@/components/applications/AppPageShell";
import SublimadoVsDtfGuide from "@/components/applications/SublimadoVsDtfGuide";
import JsonLd from "@/components/JsonLd";

const TITLE = "Sublimation vs DTF: which one for your t-shirt or tote?";
const DESCRIPTION =
  "Direct comparison between sublimation and DTF for custom t-shirts and tote bags: what fabric each one accepts, dark colors, durability, and which one fits your design.";

// See the equivalent ES route (aplicaciones/guia-sublimado-vs-dtf/page.tsx)
// for why this is a single path segment: it avoids colliding with the
// dynamic combo route, which requires exactly 2 segments.
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/en/applications/guide-sublimation-vs-dtf",
    languages: {
      es: "/aplicaciones/guia-sublimado-vs-dtf",
      en: "/en/applications/guide-sublimation-vs-dtf",
      "x-default": "/aplicaciones/guia-sublimado-vs-dtf",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Vibra Sagrada",
    locale: "en_US",
    title: TITLE,
    description: DESCRIPTION,
    url: "/en/applications/guide-sublimation-vs-dtf",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: TITLE }],
  },
};

const FAQS = [
  {
    q: "Which one looks better on a dark-colored t-shirt or tote?",
    a: "DTF. Sublimation works best on light fabric because the ink is translucent and needs a light base to show true color; on a dark background it looks washed out.",
  },
  {
    q: "Can I order just one piece with either technique?",
    a: "Yes — neither one has a production minimum, unlike screen printing, which is more cost-effective in volume.",
  },
  {
    q: "Which one holds up to more washes?",
    a: "Both hold up to normal washing without cracking or peeling, washed inside out. The real difference between them isn't durability — it's what fabric and color each one accepts.",
  },
  {
    q: "How do I order my piece?",
    a: "Message us on WhatsApp with your design or idea and the fabric/color of your t-shirt or tote — we'll confirm which technique fits, the timeline, and the price before producing it.",
  },
];

export default function SublimationVsDtfPage() {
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
    <AppPageShell locale="en" alternateHref="/aplicaciones/guia-sublimado-vs-dtf">
      <JsonLd data={FAQ_JSON_LD} />
      <SublimadoVsDtfGuide locale="en" />
    </AppPageShell>
  );
}
