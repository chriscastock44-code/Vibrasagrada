import type { MetadataRoute } from "next";
import { getAllProducts } from "@/lib/products";
import { SITE_URL } from "@/lib/constants";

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
    ...productEntries,
  ];
}
