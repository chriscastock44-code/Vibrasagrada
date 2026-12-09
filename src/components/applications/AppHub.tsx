import Link from "next/link";
import {
  PRODUCTS,
  getCombosForProduct,
  getComboUrls,
  getTechnique,
  type Locale,
} from "@/lib/applicationLandings";

const UI: Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    intro: string;
    vibraSagradaHeading: string;
    barksAndPawsHeading: string;
    comparisonsHeading: string;
    sublimadoVsDtfLabel: string;
  }
> = {
  es: {
    eyebrow: "Guía de técnicas",
    title: "Técnicas de personalización, por producto",
    intro:
      "En Vibra Sagrada y Barks & Paws no usamos una sola técnica para todo: cada producto y cada tipo de diseño tiene una técnica de personalización que le queda mejor — sublimado, estampado, vinil textil, DTF, DTF UV, vinil puff, bordado o intervenciones artísticas hechas a mano. Esta guía explica, producto por producto, qué hace cada técnica, en qué se diferencia de las demás y cómo elegir la correcta según tu diseño. Si no sabes cuál te conviene, también puedes escribirnos directo por WhatsApp y te ayudamos a decidir.",
    vibraSagradaHeading: "Vibra Sagrada",
    barksAndPawsHeading: "Barks & Paws (mascotas)",
    comparisonsHeading: "Comparativas",
    sublimadoVsDtfLabel: "Sublimado vs DTF: ¿cuál elegir?",
  },
  en: {
    eyebrow: "Technique guide",
    title: "Customization techniques, by product",
    intro:
      "At Vibra Sagrada and Barks & Paws we don't use one technique for everything: every product and every kind of design has a customization technique that fits it best — sublimation, screen printing, heat transfer vinyl, DTF, UV DTF, puff vinyl, embroidery, or hand-made artistic interventions. This guide explains, product by product, what each technique does, how it differs from the others, and how to pick the right one for your design. If you're not sure which one fits, you can also message us directly on WhatsApp and we'll help you decide.",
    vibraSagradaHeading: "Vibra Sagrada",
    barksAndPawsHeading: "Barks & Paws (pets)",
    comparisonsHeading: "Comparisons",
    sublimadoVsDtfLabel: "Sublimation vs DTF: which one to pick?",
  },
};

export default function AppHub({ locale }: { locale: Locale }) {
  const t = UI[locale];
  const vibraSagradaProducts = PRODUCTS.filter((p) => p.brand === "Vibra Sagrada");
  const barksAndPawsProducts = PRODUCTS.filter((p) => p.brand === "Barks & Paws");

  const renderProductGroup = (products: typeof PRODUCTS) => (
    <div className="mt-6 flex flex-col gap-6">
      {products.map((product) => {
        const combos = getCombosForProduct(product.key);
        if (combos.length === 0) return null;
        return (
          <div key={product.key} className="card-pop p-6">
            <h3 className="font-heading text-lg font-bold">{product[locale].name}</h3>
            <p className="mt-2 font-body text-sm leading-relaxed text-brand-black/80">
              {product[locale].intro}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {combos.map((combo) => {
                const technique = getTechnique(combo.techniqueKey)!;
                const urls = getComboUrls(product.key, combo.techniqueKey);
                return (
                  <li key={combo.techniqueKey}>
                    <Link href={urls[locale]} className="tag-pop bg-brand-cream hover:bg-brand-yellow">
                      {technique[locale].name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </div>
  );

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <span className="tag-pop bg-brand-yellow">{t.eyebrow}</span>
      <h1 className="font-editorial mt-3 text-3xl uppercase leading-tight sm:text-4xl">
        {t.title}
      </h1>
      <p className="mt-5 font-body text-base leading-relaxed text-brand-black/90">
        {t.intro}
      </p>

      <h2 className="font-heading mt-10 text-xl font-bold">{t.vibraSagradaHeading}</h2>
      {renderProductGroup(vibraSagradaProducts)}

      <h2 className="font-heading mt-10 text-xl font-bold">{t.barksAndPawsHeading}</h2>
      {renderProductGroup(barksAndPawsProducts)}

      <h2 className="font-heading mt-10 text-xl font-bold">{t.comparisonsHeading}</h2>
      <ul className="mt-4 flex flex-wrap gap-2">
        <li>
          <Link
            href={locale === "es" ? "/aplicaciones/guia-sublimado-vs-dtf" : "/en/applications/guide-sublimation-vs-dtf"}
            className="tag-pop bg-brand-cream hover:bg-brand-yellow"
          >
            {t.sublimadoVsDtfLabel}
          </Link>
        </li>
      </ul>
    </article>
  );
}
