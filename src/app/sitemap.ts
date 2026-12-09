import type { MetadataRoute } from "next";
import { getAllProducts } from "@/lib/products";
import { SITE_URL } from "@/lib/constants";
import { COMBOS, getComboUrls } from "@/lib/applicationLandings";

// Sitemap dinámico: antes no existía ninguno. Se jala directo de la base
// de datos así que siempre refleja los productos reales (activos) de la
// tienda, sin mantenimiento aparte — mismo criterio que ya se usa en
// /tienda y /catalogo. No incluye /admin (privado), /catalogo (privado,
// solo por enlace — llevaría la intención contraria a tenerlo "sin
// indexar" si además lo anunciamos en el sitemap), ni /tienda/carrito o
// /tienda/checkout* (páginas transaccionales sin valor de contenido).
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getAllProducts({ onlyActive: true });

  const productEntries: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${SITE_URL}/tienda/${product.slug}`,
    lastModified: new Date(product.updatedAt),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  // Las 19 páginas de combo producto×técnica (ver src/lib/
  // applicationLandings.ts), en ambos idiomas: 38 URLs. No están en ningún
  // menú del sitio (ver comentario en aplicaciones/layout.tsx) pero sí se
  // anuncian aquí para que Google y los crawlers de IA las descubran e
  // indexen — ese es justo el propósito de esta guía "oculta".
  const applicationEntries: MetadataRoute.Sitemap = COMBOS.flatMap(
    ({ productKey, techniqueKey }) => {
      const urls = getComboUrls(productKey, techniqueKey);
      return [
        {
          url: `${SITE_URL}${urls.es}`,
          lastModified: new Date(),
          changeFrequency: "monthly" as const,
          priority: 0.6,
        },
        {
          url: `${SITE_URL}${urls.en}`,
          lastModified: new Date(),
          changeFrequency: "monthly" as const,
          priority: 0.6,
        },
      ];
    },
  );

  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/tienda`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/barks-and-paws`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/aplicaciones`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/en/applications`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/aplicaciones/guia-sublimado-vs-dtf`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.65,
    },
    {
      url: `${SITE_URL}/en/applications/guide-sublimation-vs-dtf`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.65,
    },
    {
      url: `${SITE_URL}/aviso-de-privacidad`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/en/privacy-notice`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    ...productEntries,
    ...applicationEntries,
  ];
}
