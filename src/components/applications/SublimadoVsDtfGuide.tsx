import Link from "next/link";
import {
  WHATSAPP_LINK,
} from "@/lib/constants";
import {
  getComboUrls,
  getProduct,
  type Locale,
} from "@/lib/applicationLandings";

// Guía comparativa standalone (no es un combo producto×técnica): responde
// la pregunta de decisión "sublimado o DTF para mi playera/tote" que hoy
// solo estaba resuelta a medias, repartida entre las FAQs de los 4 combos
// afectados (playera×sublimado, playera×dtf, tote×sublimado, tote×dtf).
// Todo el contenido técnico (tela compatible, colores oscuros, mínimo de
// producción, durabilidad) es el mismo dato real que ya vive en
// TECHNIQUES (sublimado/dtf) dentro de applicationLandings.ts — aquí solo
// se reorganiza en formato de comparación, nada se inventa de nuevo.

const UI = {
  es: {
    breadcrumbHub: "Guía de personalización",
    pageLabel: "Sublimado vs DTF",
    eyebrow: "Comparativa de técnicas",
    h1: "Sublimado vs DTF: ¿cuál elegir para tu playera o tote?",
    intro:
      "Son las dos técnicas que más dudas generan cuando quieres un diseño a todo color — con fotografías, degradados o muchos colores — en una playera o un tote. La diferencia real no es de calidad entre una y otra: es de qué tela tienes y qué tan oscura es.",
    fabricTitle: "Lo primero: ¿de qué tela es tu playera o tote?",
    fabricBody:
      "El sublimado necesita tela con contenido de poliéster — la tinta se incrusta ahí con calor, no funciona sobre algodón 100%. El DTF no tiene esa restricción: funciona en cualquier tela (poliéster, algodón, mezclas) y también sobre colores oscuros, sin perder fidelidad de color. Si no sabes de qué tela es tu prenda o tote, DTF es la opción que no depende de acertarle.",
    tableTitle: "Comparación directa",
    tableHeaders: { criterio: "Criterio", sublimado: "Sublimado", dtf: "DTF" },
    rows: [
      {
        criterio: "Tela compatible",
        sublimado: "Necesita contenido de poliéster",
        dtf: "Cualquier tela, incluido algodón 100%",
      },
      {
        criterio: "Colores oscuros",
        sublimado:
          "No recomendado — la tinta es translúcida y necesita una base clara para verse fiel",
        dtf: "Sí, sin perder color",
      },
      {
        criterio: "Fotografías y degradados",
        sublimado: "Sí, nivel de detalle muy alto",
        dtf: "Sí, nivel de detalle alto",
      },
      {
        criterio: "Mínimo de producción",
        sublimado: "Ninguno — se puede pedir una sola pieza",
        dtf: "Ninguno — se puede pedir una sola pieza",
      },
      {
        criterio: "Tacto del diseño",
        sublimado: "Ninguno: queda dentro de la tela, no se siente encima",
        dtf: "Ligero, más parecido a tela que a vinil",
      },
      {
        criterio: "Durabilidad",
        sublimado: "No se agrieta ni se despega con lavado normal",
        dtf: "No se agrieta con lavado normal; evitar planchar directo sobre el diseño",
      },
    ],
    faqTitle: "Preguntas frecuentes",
    faqs: [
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
    ],
    seeApplied: "Ve estas técnicas aplicadas",
    ctaTitle: "¿Listo para tu pieza?",
    ctaWhatsApp: "WhatsApp",
    backToHub: "← Volver a la guía completa",
  },
  en: {
    breadcrumbHub: "Customization guide",
    pageLabel: "Sublimation vs DTF",
    eyebrow: "Technique comparison",
    h1: "Sublimation vs DTF: which one for your t-shirt or tote?",
    intro:
      "These are the two techniques that raise the most questions when you want a full-color design — photos, gradients, lots of colors — on a t-shirt or tote. The real difference isn't quality between the two: it's what fabric you have and how dark it is.",
    fabricTitle: "First: what fabric is your t-shirt or tote?",
    fabricBody:
      "Sublimation needs fabric with polyester content — the ink bonds into it with heat, and it doesn't work on 100% cotton. DTF doesn't have that restriction: it works on any fabric (polyester, cotton, blends) and on dark colors too, without losing color accuracy. If you're not sure what fabric your piece is, DTF is the option that doesn't depend on guessing right.",
    tableTitle: "Direct comparison",
    tableHeaders: { criterio: "Criterion", sublimado: "Sublimation", dtf: "DTF" },
    rows: [
      {
        criterio: "Compatible fabric",
        sublimado: "Needs polyester content",
        dtf: "Any fabric, including 100% cotton",
      },
      {
        criterio: "Dark colors",
        sublimado:
          "Not recommended — the ink is translucent and needs a light base to show true color",
        dtf: "Yes, without losing color",
      },
      {
        criterio: "Photos and gradients",
        sublimado: "Yes, very high level of detail",
        dtf: "Yes, high level of detail",
      },
      {
        criterio: "Production minimum",
        sublimado: "None — a single piece can be ordered",
        dtf: "None — a single piece can be ordered",
      },
      {
        criterio: "Feel of the design",
        sublimado: "None: it lives inside the fabric, you can't feel it on top",
        dtf: "Slight, closer to fabric than to vinyl",
      },
      {
        criterio: "Durability",
        sublimado: "Doesn't crack or peel with normal washing",
        dtf: "Doesn't crack with normal washing; avoid ironing directly over the design",
      },
    ],
    faqTitle: "Frequently asked questions",
    faqs: [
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
    ],
    seeApplied: "See these techniques applied",
    ctaTitle: "Ready for your piece?",
    ctaWhatsApp: "WhatsApp",
    backToHub: "← Back to the full guide",
  },
} satisfies Record<Locale, Record<string, unknown>>;

const RELEVANT_COMBOS: Array<{ productKey: string; techniqueKey: string }> = [
  { productKey: "playera", techniqueKey: "sublimado" },
  { productKey: "playera", techniqueKey: "dtf" },
  { productKey: "tote", techniqueKey: "sublimado" },
  { productKey: "tote", techniqueKey: "dtf" },
];

export default function SublimadoVsDtfGuide({ locale }: { locale: Locale }) {
  const t = UI[locale];
  const hubHref = locale === "es" ? "/aplicaciones" : "/en/applications";

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <nav className="mb-6 font-body text-xs text-brand-black/60">
        <Link href={hubHref} className="hover:text-brand-navy hover:underline">
          {t.breadcrumbHub}
        </Link>
        {" / "}
        <span>{t.pageLabel}</span>
      </nav>

      <span className="tag-pop bg-brand-yellow">{t.eyebrow}</span>

      <h1 className="font-editorial mt-3 text-3xl uppercase leading-tight sm:text-4xl">
        {t.h1}
      </h1>

      <p className="mt-5 font-body text-base leading-relaxed text-brand-black/90">
        {t.intro}
      </p>

      <section className="card-pop mt-8 p-6">
        <h2 className="font-heading text-lg font-bold">{t.fabricTitle}</h2>
        <p className="mt-3 font-body text-sm leading-relaxed text-brand-black/85">
          {t.fabricBody}
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-heading text-xl font-bold">{t.tableTitle}</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border-2 border-brand-black">
          <table className="w-full min-w-[480px] border-collapse font-body text-sm">
            <thead>
              <tr className="bg-brand-yellow text-left">
                <th className="p-3 font-heading font-bold">{t.tableHeaders.criterio}</th>
                <th className="p-3 font-heading font-bold">{t.tableHeaders.sublimado}</th>
                <th className="p-3 font-heading font-bold">{t.tableHeaders.dtf}</th>
              </tr>
            </thead>
            <tbody>
              {t.rows.map((row) => (
                <tr key={row.criterio} className="border-t border-brand-black/15">
                  <td className="p-3 font-semibold">{row.criterio}</td>
                  <td className="p-3 text-brand-black/85">{row.sublimado}</td>
                  <td className="p-3 text-brand-black/85">{row.dtf}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-heading text-xl font-bold">{t.faqTitle}</h2>
        <dl className="mt-4 flex flex-col gap-4">
          {t.faqs.map((faq) => (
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
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-pop btn-pop-primary px-5 py-2 text-xs"
        >
          {t.ctaWhatsApp}
        </a>
      </section>

      <nav className="mt-10">
        <h2 className="font-heading text-base font-bold">{t.seeApplied}</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {RELEVANT_COMBOS.map(({ productKey, techniqueKey }) => {
            const product = getProduct(productKey)!;
            const urls = getComboUrls(productKey, techniqueKey);
            return (
              <li key={`${productKey}-${techniqueKey}`}>
                <Link href={urls[locale]} className="tag-pop bg-white hover:bg-brand-pink">
                  {product[locale].name}
                  {" · "}
                  {techniqueKey === "sublimado"
                    ? (locale === "es" ? "sublimado" : "sublimation")
                    : "DTF"}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <Link
        href={hubHref}
        className="mt-10 inline-block font-body text-sm font-semibold underline decoration-2 underline-offset-4 hover:text-brand-navy"
      >
        {t.backToHub}
      </Link>
    </article>
  );
}
