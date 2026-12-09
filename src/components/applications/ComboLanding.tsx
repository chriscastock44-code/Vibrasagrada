import Link from "next/link";
import {
  WHATSAPP_LINK,
} from "@/lib/constants";
import {
  getCombosForProduct,
  getCombosForTechnique,
  getComboUrls,
  getProduct,
  getTechnique,
  type Combo,
  type Locale,
  type Product,
  type Technique,
} from "@/lib/applicationLandings";

const UI = {
  es: {
    breadcrumbHub: "Guía de personalización",
    whatTitle: "¿Qué es esta técnica?",
    durabilityTitle: "Durabilidad y cuidados",
    productTitle: (name: string) => `Sobre ${name.toLowerCase()}`,
    faqTitle: "Preguntas frecuentes",
    ctaTitle: "¿Listo para tu pieza?",
    ctaShop: "Ver en la tienda",
    otherTechniques: (name: string) => `Otras técnicas para ${name.toLowerCase()}`,
    otherProducts: (name: string) => `${name} en otros productos`,
    backToHub: "← Volver a la guía completa",
  },
  en: {
    breadcrumbHub: "Customization guide",
    whatTitle: "What is this technique?",
    durabilityTitle: "Durability and care",
    productTitle: (name: string) => `About ${name.toLowerCase()}`,
    faqTitle: "Frequently asked questions",
    ctaTitle: "Ready for your piece?",
    ctaShop: "View in the shop",
    otherTechniques: (name: string) => `Other techniques for ${name.toLowerCase()}`,
    otherProducts: (name: string) => `${name} on other products`,
    backToHub: "← Back to the full guide",
  },
} satisfies Record<Locale, Record<string, unknown>>;

export default function ComboLanding({
  locale,
  product,
  technique,
  combo,
}: {
  locale: Locale;
  product: Product;
  technique: Technique;
  combo: Combo;
}) {
  const t = UI[locale];
  const copy = combo[locale];
  const productCopy = product[locale];
  const techniqueCopy = technique[locale];
  const hubHref = locale === "es" ? "/aplicaciones" : "/en/applications";

  const siblings = getCombosForProduct(product.key).filter(
    (c) => c.techniqueKey !== technique.key,
  );

  // Cruce inverso al de arriba: la misma técnica en otros productos (p. ej.
  // desde playera×bordado hacia tote×bordado), para que "bordado" (o
  // cualquier técnica) quede enlazado como tema transversal entre productos,
  // no solo dentro de un mismo producto.
  const sameTechniqueOtherProducts = getCombosForTechnique(technique.key).filter(
    (c) => c.productKey !== product.key,
  );

  const whatsappMessage =
    locale === "es"
      ? `Hola! Me interesa ${productCopy.name.toLowerCase()} con ${techniqueCopy.name.toLowerCase()}.`
      : `Hi! I'm interested in ${productCopy.name.toLowerCase()} with ${techniqueCopy.name.toLowerCase()}.`;

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <nav className="mb-6 font-body text-xs text-brand-black/60">
        <Link href={hubHref} className="hover:text-brand-navy hover:underline">
          {t.breadcrumbHub}
        </Link>
        {" / "}
        <span>{productCopy.name}</span>
        {" / "}
        <span>{techniqueCopy.name}</span>
      </nav>

      <span className="tag-pop bg-brand-yellow">{product.brand}</span>

      <h1 className="font-editorial mt-3 text-3xl uppercase leading-tight sm:text-4xl">
        {copy.h1}
      </h1>

      <p className="mt-5 font-body text-base leading-relaxed text-brand-black/90">
        {copy.intro}
      </p>

      <section className="card-pop mt-8 p-6">
        <h2 className="font-heading text-lg font-bold">{t.whatTitle}</h2>
        <p className="mt-3 font-body text-sm leading-relaxed text-brand-black/85">
          {techniqueCopy.what}
        </p>
      </section>

      <section className="card-pop mt-6 p-6">
        <h2 className="font-heading text-lg font-bold">{t.durabilityTitle}</h2>
        <p className="mt-3 font-body text-sm leading-relaxed text-brand-black/85">
          {techniqueCopy.durability}
        </p>
      </section>

      <section className="mt-6 rounded-2xl border-2 border-brand-black bg-white/60 p-6">
        <h2 className="font-heading text-lg font-bold">
          {t.productTitle(productCopy.name)}
        </h2>
        <p className="mt-3 font-body text-sm leading-relaxed text-brand-black/85">
          {productCopy.intro}
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-heading text-xl font-bold">{t.faqTitle}</h2>
        <dl className="mt-4 flex flex-col gap-4">
          {copy.faqs.map((faq) => (
            <div key={faq.q} className="border-b border-brand-black/15 pb-4">
              <dt className="font-body text-sm font-semibold">{faq.q}</dt>
              <dd className="mt-1.5 font-body text-sm leading-relaxed text-brand-black/80">
                {faq.a}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="pattern-raya card-pop mt-10 flex flex-col items-start gap-4 p-6 text-brand-cream sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-editorial text-xl uppercase">{t.ctaTitle}</h2>
        <div className="flex flex-wrap gap-3">
          <a
            href={`${WHATSAPP_LINK}?text=${encodeURIComponent(whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pop btn-pop-primary px-5 py-2 text-xs"
          >
            WhatsApp
          </a>
          <Link href={product.brandPath} className="btn-pop border-brand-cream bg-transparent px-5 py-2 text-xs text-brand-cream">
            {t.ctaShop}
          </Link>
        </div>
      </section>

      {siblings.length > 0 && (
        <nav className="mt-10">
          <h2 className="font-heading text-base font-bold">
            {t.otherTechniques(productCopy.name)}
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {siblings.map((sibling) => {
              const siblingTechnique = getTechnique(sibling.techniqueKey)!;
              const urls = getComboUrls(product.key, sibling.techniqueKey);
              return (
                <li key={sibling.techniqueKey}>
                  <Link
                    href={urls[locale]}
                    className="tag-pop bg-white hover:bg-brand-pink"
                  >
                    {siblingTechnique[locale].name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}

      {sameTechniqueOtherProducts.length > 0 && (
        <nav className="mt-6">
          <h2 className="font-heading text-base font-bold">
            {t.otherProducts(techniqueCopy.name)}
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {sameTechniqueOtherProducts.map((sibling) => {
              const siblingProduct = getProduct(sibling.productKey)!;
              const urls = getComboUrls(sibling.productKey, technique.key);
              return (
                <li key={sibling.productKey}>
                  <Link
                    href={urls[locale]}
                    className="tag-pop bg-white hover:bg-brand-pink"
                  >
                    {siblingProduct[locale].name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}

      <Link
        href={hubHref}
        className="mt-10 inline-block font-body text-sm font-semibold underline decoration-2 underline-offset-4 hover:text-brand-navy"
      >
        {t.backToHub}
      </Link>
    </article>
  );
}
